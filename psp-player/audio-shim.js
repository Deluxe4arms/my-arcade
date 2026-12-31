/*
 * Copyright (c) 2026 Antonio Ricciardi (from root-hunter/ppsspp-web)
 * SPDX-License-Identifier: GPL-2.0-or-later
 *
 * ScriptProcessor -> AudioWorklet polyfill for Chrome 126+ / cross-browser SDL2 audio.
 */
(() => {
  'use strict';

  const SP_SHIM_WORKLET = `
class PPSSPPSpShim extends AudioWorkletProcessor {
  constructor(opts) {
    super(opts);
    const p = opts.processorOptions || {};
    this._nCh = p.channels || 2;
    this._cap = p.cap || 65536;
    this._ctrl = new Int32Array(p.sab, 0, 8);
    this._data = new Float32Array(p.sab, 32, this._cap * this._nCh);
    this._last = new Float32Array(this._nCh);
    this._ramp = 0;
    this._rampFrames = 128;
  }
  process(inputs, outputs) {
    const ch = outputs[0];
    if (!ch || !ch[0]) return true;
    const n = ch[0].length;
    let r = Atomics.load(this._ctrl, 1);
    const w = Atomics.load(this._ctrl, 0);
    const avail = (w - r + this._cap) % this._cap;
    const read = Math.min(n, avail);
    let ramp = this._ramp;
    for (let i = 0; i < read; i++) {
      const blend = ramp > 0 ? 1.0 - ramp / this._rampFrames : 1.0;
      for (let c = 0; c < ch.length; c++) {
        const src = this._data[r * this._nCh + Math.min(c, this._nCh - 1)];
        const out = ramp > 0 ? this._last[c] * (1.0 - blend) + src * blend : src;
        ch[c][i] = out;
        this._last[c] = out;
      }
      if (ramp > 0) ramp--;
      r = (r + 1) % this._cap;
    }
    this._ramp = ramp;
    if (read < n) {
      Atomics.add(this._ctrl, 4, 1);
      this._ramp = this._rampFrames;
      for (let i = read; i < n; i++) {
        for (let c = 0; c < ch.length; c++) {
          this._last[c] *= 0.985;
          ch[c][i] = Math.abs(this._last[c]) < 0.00001 ? 0 : this._last[c];
        }
      }
    }
    Atomics.store(this._ctrl, 1, r);
    Atomics.add(this._ctrl, 2, read);
    return true;
  }
}
registerProcessor('ppsspp-sp-shim', PPSSPPSpShim);
`;

  const moduleCtxSet = new WeakSet();
  const modulePending = new WeakMap();

  async function ensureSpShimModule(ctx) {
    if (moduleCtxSet.has(ctx)) return true;
    if (modulePending.has(ctx)) return modulePending.get(ctx);
    const p = (async () => {
      try {
        // Load real same-origin file first (100% compatible with iOS/iPadOS Safari COEP: require-corp!)
        const workletUrl = new URL('./audio-worklet.js?v=54', window.location.href).href;
        await Promise.race([
          ctx.audioWorklet.addModule(workletUrl),
          new Promise((_, rej) => setTimeout(() => rej(new Error('AudioWorklet timeout')), 2500)),
        ]);
        moduleCtxSet.add(ctx);
        return true;
      } catch (_) {
        try {
          const blob = new Blob([SP_SHIM_WORKLET], { type: 'application/javascript' });
          const url = URL.createObjectURL(blob);
          await Promise.race([
            ctx.audioWorklet.addModule(url),
            new Promise((_, rej) => setTimeout(() => rej(new Error('AudioWorklet timeout')), 2000)),
          ]);
          URL.revokeObjectURL(url);
          moduleCtxSet.add(ctx);
          return true;
        } catch (_) {
          return false;
        }
      }
    })();
    modulePending.set(ctx, p);
    return p;
  }

  function makeScriptProcessorShim(ctx, bufferSize, nIn, nOut) {
    const nCh = Math.max(1, nOut || 2);
    const bufsz = bufferSize || 2048;
    const SR = ctx.sampleRate || 44100;
    const RING_CAP = 32768;
    const LOOKAHEAD = Math.max(SR * 0.07, bufsz * 2);
    const MAX_FILL = Math.max(SR * 0.18, bufsz * 5);
    const MAX_BURST = 16;

    let _handler = null;
    let _wn = null;
    let _gain = null;
    let _dest = null;
    let _timerId = null;
    let _fakeBuf = null;
    let _fakeChannels = [];
    let _ctrl = null;
    let _data = null;
    let _playheadStartTime = 0;
    let _producedFrames = 0;
    let _lastUnderruns = 0;
    let _adaptiveExtra = 0;
    let _lastUnderrunTime = 0;

    try {
      _fakeBuf = ctx.createBuffer(nCh, bufsz, SR);
      _fakeChannels = Array.from({ length: nCh }, (_, c) => _fakeBuf.getChannelData(c));
    } catch (_) {}

    function pushOne() {
      if (!_handler || !_fakeBuf || !_wn || !_ctrl || !_data) return false;
      let w = Atomics.load(_ctrl, 0);
      const r = Atomics.load(_ctrl, 1);
      const used = (w - r + RING_CAP) % RING_CAP;
      const free = RING_CAP - 1 - used;
      if (bufsz > free) return false;
      try {
        _handler({ outputBuffer: _fakeBuf });
      } catch (_) {
        return false;
      }
      for (let i = 0; i < bufsz; i++) {
        for (let c = 0; c < nCh; c++) {
          _data[w * nCh + c] = _fakeChannels[c][i];
        }
        w = (w + 1) % RING_CAP;
      }
      Atomics.store(_ctrl, 0, w);
      _producedFrames += bufsz;
      return true;
    }

    function resetPlayhead(now) {
      _playheadStartTime = now || ctx.currentTime || 0;
      _producedFrames = 0;
    }

    function pump() {
      if (ctx.state !== 'running' || !_handler || !_wn) return;
      if (!_playheadStartTime) resetPlayhead(ctx.currentTime);

      const underruns = Atomics.load(_ctrl, 4);
      if (underruns !== _lastUnderruns) {
        _lastUnderruns = underruns;
        _lastUnderrunTime = ctx.currentTime;
        _adaptiveExtra = Math.min(SR * 0.12, _adaptiveExtra + bufsz);
      } else if (_adaptiveExtra > 0 && ctx.currentTime - _lastUnderrunTime > 3.0) {
        _adaptiveExtra = Math.max(0, _adaptiveExtra - bufsz * 0.25);
      }

      const writePos = Atomics.load(_ctrl, 0);
      const readPos = Atomics.load(_ctrl, 1);
      const ringFill = (writePos - readPos + RING_CAP) % RING_CAP;
      const targetFill = LOOKAHEAD + _adaptiveExtra;
      const maxFill = MAX_FILL + _adaptiveExtra;
      if (ringFill > maxFill) return;

      let elapsedFrames = Math.max(0, Math.floor((ctx.currentTime - _playheadStartTime) * SR));
      if (_producedFrames < elapsedFrames - maxFill) {
        resetPlayhead(ctx.currentTime);
        elapsedFrames = 0;
      }
      const targetProducedFrames = elapsedFrames + targetFill;
      const maxProducedFrames = elapsedFrames + maxFill;

      let n = 0;
      while (
        _producedFrames + bufsz <= targetProducedFrames &&
        _producedFrames + bufsz <= maxProducedFrames &&
        ringFill + n * bufsz < maxFill &&
        n < MAX_BURST
      ) {
        if (!pushOne()) break;
        n++;
      }
    }

    function startPump() {
      if (_timerId) return;
      pump();
      _timerId = setInterval(pump, 2);
    }

    function tryFinalize() {
      if (!_wn || !_dest) return;
      _gain = ctx.createGain();
      _gain.gain.value = 1.0;
      _wn.connect(_gain);
      _gain.connect(_dest);
      if (_handler) startPump();
    }

    (async () => {
      const ok = await ensureSpShimModule(ctx);
      if (!ok || typeof SharedArrayBuffer === 'undefined') return;
      try {
        const sab = new SharedArrayBuffer(32 + RING_CAP * nCh * 4);
        _ctrl = new Int32Array(sab, 0, 8);
        _data = new Float32Array(sab, 32, RING_CAP * nCh);
        _wn = new AudioWorkletNode(ctx, 'ppsspp-sp-shim', {
          numberOfInputs: 0,
          numberOfOutputs: 1,
          outputChannelCount: [nCh],
          processorOptions: { channels: nCh, cap: RING_CAP, sab },
        });
        tryFinalize();
      } catch (_) {}
    })();

    return {
      get onaudioprocess() { return _handler; },
      set onaudioprocess(fn) {
        _handler = fn;
        if (_wn && _dest && !_timerId) startPump();
      },
      connect(dest) { _dest = dest; tryFinalize(); },
      disconnect() {
        if (_timerId) { clearInterval(_timerId); _timerId = null; }
        try { if (_gain) _gain.disconnect(); } catch (_) {}
        try { if (_wn) _wn.disconnect(); } catch (_) {}
      },
      addEventListener() {},
      removeEventListener() {},
    };
  }

  window.installPpssppAudioShim = async function installPpssppAudioShim(ctx) {
    if (!ctx || !ctx.audioWorklet || typeof SharedArrayBuffer === 'undefined') return false;
    const loaded = await ensureSpShimModule(ctx);
    if (!loaded) return false;
    const proto = AudioContext.prototype;
    if (proto._ppssppSpPatched) return true;
    proto._ppssppSpPatched = true;
    proto.createScriptProcessor = function (bufSize, nIn, nOut) {
      return makeScriptProcessorShim(this, bufSize, nIn, nOut);
    };
    return true;
  };
})();

/*
 * Copyright (c) 2026 Antonio Ricciardi (from root-hunter/ppsspp-web)
 * SPDX-License-Identifier: GPL-2.0-or-later
 *
 * Same-origin AudioWorkletProcessor for PPSSPP SDL2 audio (Safari/iOS COEP: require-corp safe).
 */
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

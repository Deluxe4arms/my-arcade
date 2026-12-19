/* ps4.arcade — Xbox / PS4 / PS3 Controller Detection, Wii Virtual Mapper & Dolphin Profile Generator */
window.PS4ArcadeControllers = (() => {
  'use strict';

  const PROFILES = {
    auto: {
      id: 'auto',
      label: 'Auto-Detect Controller',
      short: 'AUTO',
      notes: 'Automatically detects Xbox, PS4 (DualShock 4), PS3 (DualShock 3), or standard controllers.',
    },
    ps4: {
      id: 'ps4',
      label: 'PS4 DualShock 4 / PS5 DualSense',
      short: 'PS4 / PS5',
      notes: 'Standard Sony layout: Cross (✕) = A/Confirm, Circle (○) = B/Shake, L1/R1 = C/Swing, L2/R2 = Z/B Trigger.',
      wiiMap: [
        ['Left Stick', 'Nunchuk Control Stick'],
        ['Right Stick', 'Wii Remote IR Pointer (Aim)'],
        ['Cross (✕)', 'Wii A Button'],
        ['R2 Trigger', 'Wii B Trigger'],
        ['L2 Trigger', 'Nunchuk Z'],
        ['L1 Bumper', 'Nunchuk C'],
        ['Square (□) / Triangle (△)', 'Wii 1 / Wii 2'],
        ['Circle (○) / R1', 'Wii Remote Shake / Swing'],
        ['Options / Share', 'Wii + / Wii −'],
        ['R3 (Click Right Stick)', 'Wii Home / Recenter IR'],
        ['D-Pad', 'Wii Remote D-Pad'],
      ],
    },
    ps3: {
      id: 'ps3',
      label: 'PS3 DualShock 3 / SIXAXIS',
      short: 'PS3',
      notes: 'Includes PS3 axis deadzone normalization & button-index fix (for USB or DsHidMini / BetterDS3 / Linux hid-sony).',
      wiiMap: [
        ['Left Stick', 'Nunchuk Control Stick'],
        ['Right Stick', 'Wii Remote IR Pointer (Aim)'],
        ['Cross (✕)', 'Wii A Button'],
        ['R2 Trigger', 'Wii B Trigger'],
        ['L2 Trigger', 'Nunchuk Z'],
        ['L1 Bumper', 'Nunchuk C'],
        ['Square (□) / Triangle (△)', 'Wii 1 / Wii 2'],
        ['Circle (○) / R1', 'Wii Remote Shake / Swing'],
        ['Start / Select', 'Wii + / Wii −'],
        ['PS / R3 Button', 'Wii Home / Recenter IR'],
        ['D-Pad', 'Wii Remote D-Pad'],
      ],
    },
    xbox: {
      id: 'xbox',
      label: 'Xbox 360 / One / Series X|S',
      short: 'XBOX',
      notes: 'XInput standard layout: A = Wii A, RT = Wii B Trigger, LT = Nunchuk Z, LB = Nunchuk C, B/RB = Shake.',
      wiiMap: [
        ['Left Stick', 'Nunchuk Control Stick'],
        ['Right Stick', 'Wii Remote IR Pointer (Aim)'],
        ['A Button', 'Wii A Button'],
        ['RT Trigger', 'Wii B Trigger'],
        ['LT Trigger', 'Nunchuk Z'],
        ['LB Bumper', 'Nunchuk C'],
        ['X / Y Buttons', 'Wii 1 / Wii 2'],
        ['B Button / RB', 'Wii Remote Shake / Swing'],
        ['Menu / View', 'Wii + / Wii −'],
        ['R3 (Click Right Stick)', 'Wii Home / Recenter IR'],
        ['D-Pad', 'Wii Remote D-Pad'],
      ],
    },
  };

  function detectGamepadType(pad) {
    if (!pad || !pad.id) return 'standard';
    const id = pad.id.toLowerCase();
    // Sony PS3 (DualShock 3 / SIXAXIS / PLAYSTATION(R)3 / 054c:0268)
    if (
      id.includes('playstation(r)3') ||
      id.includes('playstation 3') ||
      id.includes('ps3') ||
      id.includes('sixaxis') ||
      id.includes('0268')
    ) {
      return 'ps3';
    }
    // Sony PS4 / PS5 (DualShock 4 / DualSense / 054c:05c4 / 09cc / 0ce6)
    if (
      id.includes('dualshock') ||
      id.includes('dualsense') ||
      id.includes('wireless controller') ||
      id.includes('054c') ||
      id.includes('ps4') ||
      id.includes('ps5') ||
      id.includes('sony')
    ) {
      return 'ps4';
    }
    // Microsoft Xbox (XInput / 045e)
    if (id.includes('xbox') || id.includes('xinput') || id.includes('045e') || id.includes('microsoft')) {
      return 'xbox';
    }
    return 'standard';
  }

  function getActiveProfileId() {
    return localStorage.getItem('ps4_arcade_ctrl_profile') || 'auto';
  }

  function setActiveProfileId(id) {
    if (!PROFILES[id]) return;
    localStorage.setItem('ps4_arcade_ctrl_profile', id);
  }

  function resolveEffectiveType(pad) {
    const selected = getActiveProfileId();
    if (selected !== 'auto') return selected;
    const detected = detectGamepadType(pad);
    return detected === 'standard' ? 'xbox' : detected;
  }

  /**
   * Normalizes raw Gamepad state across Xbox, PS4, and PS3 controllers
   * (handles PS3 non-standard mapping fallback where D-Pad / Cross / Circle can shift on older drivers).
   */
  function readNormalizedState(pad) {
    if (!pad) return null;
    const type = detectGamepadType(pad);
    const deadzone = type === 'ps3' ? 0.18 : 0.12;
    const dz = (v) => (Math.abs(v || 0) < deadzone ? 0 : v);
    const btn = (i) => {
      const b = pad.buttons && pad.buttons[i];
      if (!b) return 0;
      return typeof b === 'number' ? b : b.pressed ? Math.max(1, b.value || 1) : b.value || 0;
    };

    // Standard W3C mapping covers Xbox, PS4, PS5, and modern PS3 USB/DsHidMini drivers
    const isStandard = pad.mapping === 'standard';
    if (isStandard || type !== 'ps3') {
      return {
        type,
        id: pad.id,
        mapping: pad.mapping || 'raw',
        lx: dz(pad.axes[0]),
        ly: dz(pad.axes[1]),
        rx: dz(pad.axes[2]),
        ry: dz(pad.axes[3]),
        south: btn(0) > 0.5, // Cross / A
        east: btn(1) > 0.5,  // Circle / B
        west: btn(2) > 0.5,  // Square / X
        north: btn(3) > 0.5, // Triangle / Y
        l1: btn(4) > 0.5,
        r1: btn(5) > 0.5,
        l2: btn(6) > 0.25,
        r2: btn(7) > 0.25,
        select: btn(8) > 0.5,
        start: btn(9) > 0.5,
        l3: btn(10) > 0.5,
        r3: btn(11) > 0.5,
        up: btn(12) > 0.5,
        down: btn(13) > 0.5,
        left: btn(14) > 0.5,
        right: btn(15) > 0.5,
        home: btn(16) > 0.5,
      };
    }

    // Legacy Linux/Raw PS3 DualShock 3 non-standard button layout fallback:
    // 0:Select, 1:L3, 2:R3, 3:Start, 4:Up, 5:Right, 6:Down, 7:Left, 8:L2, 9:R2, 10:L1, 11:R1, 12:Tri, 13:Cir, 14:Cross, 15:Sq, 16:PS
    return {
      type: 'ps3',
      id: pad.id,
      mapping: 'ps3-legacy-fix',
      lx: dz(pad.axes[0]),
      ly: dz(pad.axes[1]),
      rx: dz(pad.axes[2]),
      ry: dz(pad.axes[3]),
      south: btn(14) > 0.5,
      east: btn(13) > 0.5,
      west: btn(15) > 0.5,
      north: btn(12) > 0.5,
      l1: btn(10) > 0.5,
      r1: btn(11) > 0.5,
      l2: btn(8) > 0.25,
      r2: btn(9) > 0.25,
      select: btn(0) > 0.5,
      start: btn(3) > 0.5,
      l3: btn(1) > 0.5,
      r3: btn(2) > 0.5,
      up: btn(4) > 0.5,
      right: btn(5) > 0.5,
      down: btn(6) > 0.5,
      left: btn(7) > 0.5,
      home: btn(16) > 0.5,
    };
  }

  /**
   * Builds EmulatorJS EJS_defaultControls config for Player 1 & Player 2
   * ensuring consistent mappings for Xbox, PS4, and PS3 controllers.
   */
  function buildEmulatorJSControls(profileId = 'auto') {
    const p1 = {
      0: { value: 'x', value2: 'BUTTON_2' }, // B / Circle
      1: { value: 's', value2: 'BUTTON_4' }, // Y / Triangle
      2: { value: 'v', value2: 'SELECT' },
      3: { value: 'enter', value2: 'START' },
      4: { value: 'up arrow', value2: 'DPAD_UP' },
      5: { value: 'down arrow', value2: 'DPAD_DOWN' },
      6: { value: 'left arrow', value2: 'DPAD_LEFT' },
      7: { value: 'right arrow', value2: 'DPAD_RIGHT' },
      8: { value: 'z', value2: 'BUTTON_1' }, // A / Cross
      9: { value: 'a', value2: 'BUTTON_3' }, // X / Square
      10: { value: 'q', value2: 'LEFT_TOP_SHOULDER' },
      11: { value: 'e', value2: 'RIGHT_TOP_SHOULDER' },
      12: { value: 'tab', value2: 'LEFT_BOTTOM_SHOULDER' },
      13: { value: 'r', value2: 'RIGHT_BOTTOM_SHOULDER' },
      14: { value: '', value2: 'LEFT_STICK' },
      15: { value: '', value2: 'RIGHT_STICK' },
      16: { value: 'h', value2: 'LEFT_STICK_X:+1' },
      17: { value: 'f', value2: 'LEFT_STICK_X:-1' },
      18: { value: 'g', value2: 'LEFT_STICK_Y:+1' },
      19: { value: 't', value2: 'LEFT_STICK_Y:-1' },
      20: { value: 'l', value2: 'RIGHT_STICK_X:+1' },
      21: { value: 'j', value2: 'RIGHT_STICK_X:-1' },
      22: { value: 'k', value2: 'RIGHT_STICK_Y:+1' },
      23: { value: 'i', value2: 'RIGHT_STICK_Y:-1' },
    };

    // For PS3/PS4 profiles, keep identical RetroPad standard tokens while exposing metadata for UI hints
    return {
      0: p1,
      1: JSON.parse(JSON.stringify(p1)),
      _profile: profileId,
    };
  }

  /**
   * Generates a real, drop-in Dolphin Emulator Wii Remote + Nunchuk .ini profile
   * for Xbox (XInput), PS4 (SDL DualShock 4), or PS3 (SDL DualShock 3).
   */
  function generateDolphinWiiIni(type) {
    if (type === 'xbox') {
      return `[Profile]
Device = XInput/0/Gamepad
Buttons/A = \`Button A\`
Buttons/B = \`Trigger R\`
Buttons/1 = \`Button X\`
Buttons/2 = \`Button Y\`
Buttons/- = Back
Buttons/+ = Start
Buttons/Home = \`Thumb R\`
D-Pad/Up = \`Pad N\`
D-Pad/Down = \`Pad S\`
D-Pad/Left = \`Pad W\`
D-Pad/Right = \`Pad E\`
IR/Up = \`Right Y+\`
IR/Down = \`Right Y-\`
IR/Left = \`Right X-\`
IR/Right = \`Right X+\`
IR/Relative Input = True
IR/Recenter = \`Thumb R\`
Shake/X = \`Button B\` | \`Shoulder R\`
Shake/Y = \`Button B\` | \`Shoulder R\`
Shake/Z = \`Button B\` | \`Shoulder R\`
Extension = Nunchuk
Nunchuk/Buttons/C = \`Shoulder L\`
Nunchuk/Buttons/Z = \`Trigger L\`
Nunchuk/Stick/Up = \`Left Y+\`
Nunchuk/Stick/Down = \`Left Y-\`
Nunchuk/Stick/Left = \`Left X-\`
Nunchuk/Stick/Right = \`Left X+\`
Nunchuk/Stick/Modifier/Range = 50.
Nunchuk/Shake/X = \`Thumb L\`
Nunchuk/Shake/Y = \`Thumb L\`
Nunchuk/Shake/Z = \`Thumb L\`
Rumble/Motor = \`Motor L\`|\`Motor R\`
`;
    }

    const deviceName =
      type === 'ps3'
        ? 'SDL/0/PS3 Controller'
        : 'SDL/0/PS4 Controller';

    return `[Profile]
Device = ${deviceName}
Buttons/A = \`Button S\`
Buttons/B = \`Trigger R\`
Buttons/1 = \`Button W\`
Buttons/2 = \`Button N\`
Buttons/- = Back
Buttons/+ = Start
Buttons/Home = Guide | \`Thumb R\`
D-Pad/Up = \`Pad N\`
D-Pad/Down = \`Pad S\`
D-Pad/Left = \`Pad W\`
D-Pad/Right = \`Pad E\`
IR/Up = \`Right Y+\`
IR/Down = \`Right Y-\`
IR/Left = \`Right X-\`
IR/Right = \`Right X+\`
IR/Relative Input = True
IR/Recenter = \`Thumb R\`
Shake/X = \`Button E\` | \`Shoulder R\`
Shake/Y = \`Button E\` | \`Shoulder R\`
Shake/Z = \`Button E\` | \`Shoulder R\`
Extension = Nunchuk
Nunchuk/Buttons/C = \`Shoulder L\`
Nunchuk/Buttons/Z = \`Trigger L\`
Nunchuk/Stick/Up = \`Left Y+\`
Nunchuk/Stick/Down = \`Left Y-\`
Nunchuk/Stick/Left = \`Left X-\`
Nunchuk/Stick/Right = \`Left X+\`
Nunchuk/Stick/Modifier/Range = 50.
Nunchuk/Shake/X = \`Thumb L\`
Nunchuk/Shake/Y = \`Thumb L\`
Nunchuk/Shake/Z = \`Thumb L\`
Rumble/Motor = \`Motor L\`|\`Motor R\`
`;
  }

  function downloadDolphinProfile(type) {
    const valid = ['xbox', 'ps4', 'ps3'].includes(type) ? type : 'ps4';
    const content = generateDolphinWiiIni(valid);
    const filename =
      valid === 'xbox'
        ? 'Wii_Xbox_Controller.ini'
        : valid === 'ps3'
          ? 'Wii_PS3_DualShock3.ini'
          : 'Wii_PS4_DualShock4.ini';
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return filename;
  }

  return {
    PROFILES,
    detectGamepadType,
    getActiveProfileId,
    setActiveProfileId,
    resolveEffectiveType,
    readNormalizedState,
    buildEmulatorJSControls,
    generateDolphinWiiIni,
    downloadDolphinProfile,
  };
})();

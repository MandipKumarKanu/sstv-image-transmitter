export const FREQ_BLACK = 1500;
export const FREQ_WHITE = 2300;
export const FREQ_RANGE = FREQ_WHITE - FREQ_BLACK;
export const FREQ_SYNC = 1200;
export const FREQ_VIS_BIT1 = 1100;
export const FREQ_VIS_BIT0 = 1300;
export const FREQ_LEADER = 1900;
export const FREQ_BREAK = 1200;

export const DEFAULT_SAMPLE_RATE = 48000;

export const MODES = {
  MARTIN_M1: {
    id: 'MARTIN_M1',
    name: 'Martin M1',
    vis: 44,
    width: 320,
    height: 256,
    colorOrder: ['g', 'b', 'r'],
    scanLineDurationMs: 146.432,
    syncPulseMs: 4.862,
    syncFreq: 1200,
    separatorMs: 0.572,
    separatorFreq: 1500,
    lineEncoder: 'martin',
  },
  MARTIN_M2: {
    id: 'MARTIN_M2',
    name: 'Martin M2',
    vis: 40,
    width: 320,
    height: 256,
    colorOrder: ['g', 'b', 'r'],
    scanLineDurationMs: 73.216,
    syncPulseMs: 4.862,
    syncFreq: 1200,
    separatorMs: 0.572,
    separatorFreq: 1500,
    lineEncoder: 'martin',
  },
  SCOTTIE_S1: {
    id: 'SCOTTIE_S1',
    name: 'Scottie S1',
    vis: 60,
    width: 320,
    height: 256,
    colorOrder: ['g', 'b', 'r'],
    scanLineDurationMs: 138.24,
    separatorMs: 1.5,
    separatorFreq: 1500,
    syncPulseMs: 9.0,
    syncFreq: 1200,
    syncPorchMs: 1.5,
    lineEncoder: 'scottie',
  },
  SCOTTIE_S2: {
    id: 'SCOTTIE_S2',
    name: 'Scottie S2',
    vis: 56,
    width: 320,
    height: 256,
    colorOrder: ['g', 'b', 'r'],
    scanLineDurationMs: 88.064,
    separatorMs: 1.5,
    separatorFreq: 1500,
    syncPulseMs: 9.0,
    syncFreq: 1200,
    syncPorchMs: 1.5,
    lineEncoder: 'scottie',
  },
  ROBOT_36: {
    id: 'ROBOT_36',
    name: 'Robot 36',
    vis: 8,
    width: 320,
    height: 240,
    colorModel: 'YCrCb',
    yScanMs: 88.0,
    crScanMs: 44.0,
    cbScanMs: 44.0,
    syncPulseMs: 9.0,
    syncFreq: 1200,
    porchMs: 3.0,
    porchFreq: 1500,
    separatorEvenMs: 4.5,
    separatorEvenFreq: 1500,
    separatorOddMs: 4.5,
    separatorOddFreq: 2300,
    chromaPorchMs: 1.5,
    chromaPorchFreq: 1500,
    lineEncoder: 'robot36',
  },
};

export function estimateDuration(modeId) {
  const mode = MODES[modeId];
  if (!mode) return 0;

  const visMs = 910;

  if (mode.lineEncoder === 'martin') {
    const lineMs = mode.syncPulseMs + mode.separatorMs
      + mode.scanLineDurationMs + mode.separatorMs
      + mode.scanLineDurationMs + mode.separatorMs
      + mode.scanLineDurationMs + mode.separatorMs;
    return (visMs + mode.height * lineMs) / 1000;
  }

  if (mode.lineEncoder === 'scottie') {
    const firstLineMs = mode.syncPulseMs + mode.syncPorchMs
      + mode.separatorMs + mode.scanLineDurationMs
      + mode.separatorMs + mode.scanLineDurationMs
      + mode.syncPulseMs + mode.syncPorchMs
      + mode.scanLineDurationMs;
    const lineMs = mode.separatorMs + mode.scanLineDurationMs
      + mode.separatorMs + mode.scanLineDurationMs
      + mode.syncPulseMs + mode.syncPorchMs
      + mode.scanLineDurationMs;
    return (visMs + firstLineMs + (mode.height - 1) * lineMs) / 1000;
  }

  if (mode.lineEncoder === 'robot36') {
    const pairMs = (
      mode.syncPulseMs + mode.porchMs + mode.yScanMs
      + mode.separatorEvenMs + mode.chromaPorchMs + mode.crScanMs
      + mode.syncPulseMs + mode.porchMs + mode.yScanMs
      + mode.separatorOddMs + mode.chromaPorchMs + mode.cbScanMs
    );
    return (visMs + (mode.height / 2) * pairMs) / 1000;
  }

  return 0;
}

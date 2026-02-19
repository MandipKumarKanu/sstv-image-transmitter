import { MODES, DEFAULT_SAMPLE_RATE } from "./modes.js";
import { msToSamples } from "./signalWriter.js";
import { writeVIS } from "./vis.js";
import { encodeMartinLine } from "./martin.js";
import { encodeScottieLine } from "./scottie.js";
import { encodeRobot36LinePair } from "./robot36.js";
import { convertLineToYCrCb, averageChroma } from "./colorspace.js";

function extractLineRGB(rgbaData, width, lineIndex) {
  const r = new Uint8Array(width);
  const g = new Uint8Array(width);
  const b = new Uint8Array(width);
  const base = lineIndex * width * 4;

  for (let x = 0; x < width; x++) {
    const idx = base + x * 4;
    r[x] = rgbaData[idx];
    g[x] = rgbaData[idx + 1];
    b[x] = rgbaData[idx + 2];
  }

  return { r, g, b };
}

function calculateBufferSize(mode, sampleRate) {
  const visSamples = msToSamples(910, sampleRate);

  if (mode.lineEncoder === "martin") {
    const lineMs =
      mode.syncPulseMs +
      mode.separatorMs +
      mode.scanLineDurationMs +
      mode.separatorMs +
      mode.scanLineDurationMs +
      mode.separatorMs +
      mode.scanLineDurationMs +
      mode.separatorMs;
    return visSamples + mode.height * msToSamples(lineMs, sampleRate);
  }

  if (mode.lineEncoder === "scottie") {
    const firstLineMs =
      mode.syncPulseMs +
      mode.syncPorchMs +
      mode.separatorMs +
      mode.scanLineDurationMs +
      mode.separatorMs +
      mode.scanLineDurationMs +
      mode.syncPulseMs +
      mode.syncPorchMs +
      mode.scanLineDurationMs;
    const lineMs =
      mode.separatorMs +
      mode.scanLineDurationMs +
      mode.separatorMs +
      mode.scanLineDurationMs +
      mode.syncPulseMs +
      mode.syncPorchMs +
      mode.scanLineDurationMs;
    return (
      visSamples +
      msToSamples(firstLineMs, sampleRate) +
      (mode.height - 1) * msToSamples(lineMs, sampleRate)
    );
  }

  if (mode.lineEncoder === "robot36") {
    const pairMs =
      mode.syncPulseMs +
      mode.porchMs +
      mode.yScanMs +
      mode.separatorEvenMs +
      mode.chromaPorchMs +
      mode.crScanMs +
      mode.syncPulseMs +
      mode.porchMs +
      mode.yScanMs +
      mode.separatorOddMs +
      mode.chromaPorchMs +
      mode.cbScanMs;
    return visSamples + (mode.height / 2) * msToSamples(pairMs, sampleRate);
  }

  return visSamples;
}

export function encodeImage(
  rgbaData,
  width,
  height,
  mode,
  sampleRate = DEFAULT_SAMPLE_RATE,
  onLineComplete = null,
) {
  const estimatedSize = calculateBufferSize(mode, sampleRate);
  const bufferSize = Math.ceil(estimatedSize * 1.1);
  const buffer = new Float32Array(bufferSize);
  const lineTimestamps = [];

  let offset = 0;
  let phase = 0;
  let result;

  result = writeVIS(buffer, offset, mode.vis, sampleRate, phase);
  offset += result.written;
  phase = result.phase;

  if (mode.lineEncoder === "martin") {
    for (let line = 0; line < height; line++) {
      lineTimestamps.push(offset);
      const linePixels = extractLineRGB(rgbaData, width, line);
      result = encodeMartinLine(
        buffer,
        offset,
        linePixels,
        mode,
        sampleRate,
        phase,
      );
      offset += result.written;
      phase = result.phase;
      onLineComplete?.(line);
    }
  } else if (mode.lineEncoder === "scottie") {
    for (let line = 0; line < height; line++) {
      lineTimestamps.push(offset);
      const linePixels = extractLineRGB(rgbaData, width, line);
      result = encodeScottieLine(
        buffer,
        offset,
        linePixels,
        mode,
        sampleRate,
        phase,
        line === 0,
      );
      offset += result.written;
      phase = result.phase;
      onLineComplete?.(line);
    }
  } else if (mode.lineEncoder === "robot36") {
    for (let pair = 0; pair < height / 2; pair++) {
      const evenLine = pair * 2;
      const oddLine = pair * 2 + 1;

      lineTimestamps.push(offset);

      const evenYCrCb = convertLineToYCrCb(
        rgbaData,
        evenLine * width * 4,
        width,
      );
      const oddYCrCb = convertLineToYCrCb(rgbaData, oddLine * width * 4, width);

      const linePairData = {
        yEven: evenYCrCb.y,
        yOdd: oddYCrCb.y,
        cr: averageChroma(evenYCrCb.cr, oddYCrCb.cr),
        cb: averageChroma(evenYCrCb.cb, oddYCrCb.cb),
      };

      result = encodeRobot36LinePair(
        buffer,
        offset,
        linePairData,
        mode,
        sampleRate,
        phase,
      );
      offset += result.written;
      phase = result.phase;

      lineTimestamps.push(offset);
      onLineComplete?.(oddLine);
    }
  }

  const samples = buffer.slice(0, offset);
  return { samples, lineTimestamps };
}

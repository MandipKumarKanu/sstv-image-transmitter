import { writeTone, writeScanPixels } from "./signalWriter.js";

export function encodeMartinLine(
  buffer,
  offset,
  linePixels,
  mode,
  sampleRate,
  phase,
) {
  let totalWritten = 0;
  let result;

  result = writeTone(
    buffer,
    offset + totalWritten,
    mode.syncFreq,
    mode.syncPulseMs,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  result = writeTone(
    buffer,
    offset + totalWritten,
    mode.separatorFreq,
    mode.separatorMs,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  for (let c = 0; c < mode.colorOrder.length; c++) {
    const channel = mode.colorOrder[c];
    const pixels = linePixels[channel];

    result = writeScanPixels(
      buffer,
      offset + totalWritten,
      pixels,
      mode.scanLineDurationMs,
      sampleRate,
      phase,
    );
    totalWritten += result.written;
    phase = result.phase;

    result = writeTone(
      buffer,
      offset + totalWritten,
      mode.separatorFreq,
      mode.separatorMs,
      sampleRate,
      phase,
    );
    totalWritten += result.written;
    phase = result.phase;
  }

  return { written: totalWritten, phase };
}

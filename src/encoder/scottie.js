import { writeTone, writeScanPixels } from "./signalWriter.js";

export function encodeScottieLine(
  buffer,
  offset,
  linePixels,
  mode,
  sampleRate,
  phase,
  isFirstLine,
) {
  let totalWritten = 0;
  let result;

  if (isFirstLine) {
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
      mode.syncPorchMs,
      sampleRate,
      phase,
    );
    totalWritten += result.written;
    phase = result.phase;
  }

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

  result = writeScanPixels(
    buffer,
    offset + totalWritten,
    linePixels.g,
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

  result = writeScanPixels(
    buffer,
    offset + totalWritten,
    linePixels.b,
    mode.scanLineDurationMs,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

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
    mode.syncPorchMs,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  result = writeScanPixels(
    buffer,
    offset + totalWritten,
    linePixels.r,
    mode.scanLineDurationMs,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  return { written: totalWritten, phase };
}

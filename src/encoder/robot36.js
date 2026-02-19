import { writeTone, writeScanPixels } from "./signalWriter.js";

export function encodeRobot36LinePair(
  buffer,
  offset,
  linePairData,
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
    mode.porchFreq,
    mode.porchMs,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  result = writeScanPixels(
    buffer,
    offset + totalWritten,
    linePairData.yEven,
    mode.yScanMs,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  result = writeTone(
    buffer,
    offset + totalWritten,
    mode.separatorEvenFreq,
    mode.separatorEvenMs,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  result = writeTone(
    buffer,
    offset + totalWritten,
    mode.chromaPorchFreq,
    mode.chromaPorchMs,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  result = writeScanPixels(
    buffer,
    offset + totalWritten,
    linePairData.cr,
    mode.crScanMs,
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
    mode.porchFreq,
    mode.porchMs,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  result = writeScanPixels(
    buffer,
    offset + totalWritten,
    linePairData.yOdd,
    mode.yScanMs,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  result = writeTone(
    buffer,
    offset + totalWritten,
    mode.separatorOddFreq,
    mode.separatorOddMs,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  result = writeTone(
    buffer,
    offset + totalWritten,
    mode.chromaPorchFreq,
    mode.chromaPorchMs,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  result = writeScanPixels(
    buffer,
    offset + totalWritten,
    linePairData.cb,
    mode.cbScanMs,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  return { written: totalWritten, phase };
}

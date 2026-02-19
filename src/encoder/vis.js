import {
  FREQ_LEADER,
  FREQ_BREAK,
  FREQ_VIS_BIT0,
  FREQ_VIS_BIT1,
  FREQ_SYNC,
} from "./modes.js";
import { writeTone } from "./signalWriter.js";

export function writeVIS(buffer, offset, visCode, sampleRate, phase) {
  let totalWritten = 0;
  let result;

  result = writeTone(
    buffer,
    offset + totalWritten,
    FREQ_LEADER,
    300,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  result = writeTone(
    buffer,
    offset + totalWritten,
    FREQ_BREAK,
    10,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  result = writeTone(
    buffer,
    offset + totalWritten,
    FREQ_LEADER,
    300,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  result = writeTone(
    buffer,
    offset + totalWritten,
    FREQ_SYNC,
    30,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  let parity = 0;
  for (let i = 0; i < 7; i++) {
    parity ^= (visCode >> i) & 1;
  }

  for (let i = 0; i < 8; i++) {
    let bit;
    if (i < 7) {
      bit = (visCode >> i) & 1;
    } else {
      bit = parity;
    }
    const freq = bit === 1 ? FREQ_VIS_BIT1 : FREQ_VIS_BIT0;
    result = writeTone(
      buffer,
      offset + totalWritten,
      freq,
      30,
      sampleRate,
      phase,
    );
    totalWritten += result.written;
    phase = result.phase;
  }

  result = writeTone(
    buffer,
    offset + totalWritten,
    FREQ_SYNC,
    30,
    sampleRate,
    phase,
  );
  totalWritten += result.written;
  phase = result.phase;

  return { written: totalWritten, phase };
}

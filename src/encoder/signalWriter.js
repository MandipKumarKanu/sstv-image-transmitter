import { FREQ_BLACK, FREQ_RANGE } from "./modes.js";

const TWO_PI = 2 * Math.PI;

export function writeTone(buffer, offset, freq, durationMs, sampleRate, phase) {
  const numSamples = Math.round((sampleRate * durationMs) / 1000);
  const phaseInc = (TWO_PI * freq) / sampleRate;

  for (let i = 0; i < numSamples; i++) {
    buffer[offset + i] = Math.sin(phase);
    phase += phaseInc;
  }

  phase %= TWO_PI;
  return { written: numSamples, phase };
}

export function writeScanPixels(
  buffer,
  offset,
  pixelValues,
  totalDurationMs,
  sampleRate,
  phase,
) {
  const count = pixelValues.length;
  const totalTargetSamples = (sampleRate * totalDurationMs) / 1000;
  let totalWritten = 0;

  for (let i = 0; i < count; i++) {
    const targetEnd = Math.round((totalTargetSamples * (i + 1)) / count);
    const numSamples = targetEnd - totalWritten;
    const freq = FREQ_BLACK + (pixelValues[i] / 255) * FREQ_RANGE;
    const phaseInc = (TWO_PI * freq) / sampleRate;

    for (let s = 0; s < numSamples; s++) {
      buffer[offset + totalWritten + s] = Math.sin(phase);
      phase += phaseInc;
    }

    totalWritten = targetEnd;
    phase %= TWO_PI;
  }

  return { written: totalWritten, phase };
}

export function msToSamples(ms, sampleRate) {
  return Math.round((sampleRate * ms) / 1000);
}

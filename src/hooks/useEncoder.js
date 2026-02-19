import { useState, useCallback, useRef } from "react";
import { AudioEngine } from "../audio/AudioEngine.js";
import { encodeImage } from "../encoder/encoder.js";

function findLineForSample(timestamps, sample) {
  let lo = 0;
  let hi = timestamps.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (timestamps[mid] <= sample) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

export function useEncoder() {
  const [status, setStatus] = useState("idle");
  const [progress, setProgress] = useState(0);
  const [currentLine, setCurrentLine] = useState(0);
  const audioEngineRef = useRef(null);
  const lineTimestampsRef = useRef(null);

  const transmit = useCallback(async (processedImage, mode) => {
    if (!audioEngineRef.current) {
      audioEngineRef.current = new AudioEngine();
    }

    const sampleRate = await audioEngineRef.current.init();

    setStatus("encoding");
    setProgress(0);
    setCurrentLine(0);

    await new Promise((resolve) => setTimeout(resolve, 0));

    const { samples, lineTimestamps } = encodeImage(
      processedImage.rgbaData,
      processedImage.width,
      processedImage.height,
      mode,
      sampleRate,
      (lineNum) => setCurrentLine(lineNum),
    );
    lineTimestampsRef.current = lineTimestamps;

    setStatus("transmitting");

    const engine = audioEngineRef.current;
    engine.onProgress = (prog, elapsed) => {
      setProgress(prog);
      const currentSample = Math.floor(elapsed * sampleRate);
      const line = findLineForSample(lineTimestamps, currentSample);
      setCurrentLine(line);
    };
    engine.onComplete = () => {
      setStatus("complete");
      setProgress(1);
    };
    engine.play(samples);
  }, []);

  const stop = useCallback(() => {
    audioEngineRef.current?.stop();
    setStatus("idle");
    setProgress(0);
    setCurrentLine(0);
  }, []);

  const reset = useCallback(() => {
    setStatus("idle");
    setProgress(0);
    setCurrentLine(0);
  }, []);

  return { status, progress, currentLine, transmit, stop, reset };
}

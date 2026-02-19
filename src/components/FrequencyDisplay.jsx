import { useState, useEffect } from "react";

export function FrequencyDisplay({ progress, isTransmitting }) {
  const [displayFreq, setDisplayFreq] = useState(null);

  useEffect(() => {
    if (!isTransmitting) {
      setDisplayFreq(null);
      return;
    }

    const baseFreq = 1500;
    const range = 800;
    const simulated =
      baseFreq + Math.abs(Math.sin(progress * Math.PI * 50)) * range;
    setDisplayFreq(Math.round(simulated));
  }, [progress, isTransmitting]);

  const text = displayFreq !== null ? `${displayFreq}` : "----";
  const suffix = displayFreq !== null ? " Hz" : "   ";

  return (
    <div className="freq-display">
      <span className="freq-display__value">{text}</span>
      <span className="freq-display__unit">{suffix}</span>
    </div>
  );
}

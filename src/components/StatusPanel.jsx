import { estimateDuration } from "../encoder/modes.js";

export function StatusPanel({ mode, status, progress }) {
  const duration = estimateDuration(mode.id);
  const elapsed = duration * progress;

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const statusLabels = {
    idle: "STANDBY",
    encoding: "ENCODING...",
    transmitting: "ON AIR",
    complete: "TX COMPLETE",
  };

  return (
    <div className="status-panel">
      <div className="status-panel__row">
        <span className="status-panel__label">MODE</span>
        <span className="status-panel__value">{mode.name}</span>
      </div>
      <div className="status-panel__row">
        <span className="status-panel__label">RES</span>
        <span className="status-panel__value">
          {mode.width}x{mode.height}
        </span>
      </div>
      <div className="status-panel__row">
        <span className="status-panel__label">DUR</span>
        <span className="status-panel__value">{formatTime(duration)}</span>
      </div>
      <div className="status-panel__row">
        <span className="status-panel__label">STATUS</span>
        <span className={`status-panel__value status-panel__value--${status}`}>
          {statusLabels[status] || "STANDBY"}
        </span>
      </div>
      {(status === "transmitting" || status === "complete") && (
        <div className="status-panel__row">
          <span className="status-panel__label">TIME</span>
          <span className="status-panel__value">
            {formatTime(elapsed)} / {formatTime(duration)}
          </span>
        </div>
      )}
    </div>
  );
}

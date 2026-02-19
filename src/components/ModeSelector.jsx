import { MODES } from "../encoder/modes.js";

export function ModeSelector({ value, onChange, disabled }) {
  return (
    <div className="control-group">
      <label className="control-label phosphor-text">MODE</label>
      <select
        className="retro-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      >
        {Object.values(MODES).map((mode) => (
          <option key={mode.id} value={mode.id}>
            {mode.name} ({mode.width}x{mode.height})
          </option>
        ))}
      </select>
    </div>
  );
}

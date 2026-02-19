export function FitModeToggle({ value, onChange, disabled }) {
  return (
    <div className="control-group">
      <label className="control-label phosphor-text">FIT</label>
      <div
        className={`toggle-switch ${disabled ? "toggle-switch--disabled" : ""}`}
      >
        <button
          className={`toggle-switch__btn ${value === "cover" ? "toggle-switch__btn--active" : ""}`}
          onClick={() => !disabled && onChange("cover")}
          disabled={disabled}
        >
          CROP
        </button>
        <button
          className={`toggle-switch__btn ${value === "contain" ? "toggle-switch__btn--active" : ""}`}
          onClick={() => !disabled && onChange("contain")}
          disabled={disabled}
        >
          FIT
        </button>
      </div>
    </div>
  );
}

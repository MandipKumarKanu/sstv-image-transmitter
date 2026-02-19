export function TransmitButton({ onClick, onStop, status, disabled }) {
  const isTransmitting = status === "transmitting";
  const isEncoding = status === "encoding";
  const isActive = isTransmitting || isEncoding;

  const handleClick = () => {
    if (isActive) {
      onStop();
    } else {
      onClick();
    }
  };

  let label = "TRANSMIT";
  if (isEncoding) label = "ENCODING";
  if (isTransmitting) label = "ABORT";

  return (
    <div className="transmit-container">
      <button
        className={`transmit-btn ${isActive ? "transmit-btn--active" : ""} ${isEncoding ? "transmit-btn--encoding" : ""}`}
        onClick={handleClick}
        disabled={disabled && !isActive}
      >
        <span className="transmit-btn__label">{label}</span>
      </button>
      {isTransmitting && <div className="transmit-btn__ring" />}
    </div>
  );
}

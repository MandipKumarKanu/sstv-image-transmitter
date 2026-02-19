export function ScanProgress({ current, total }) {
  const segments = 20;
  const filledSegments =
    total > 0 ? Math.round((current / total) * segments) : 0;

  return (
    <div className="scan-progress">
      <label className="control-label phosphor-text">
        SCAN LINE {current}/{total}
      </label>
      <div className="scan-progress__bar">
        {Array.from({ length: segments }, (_, i) => (
          <div
            key={i}
            className={`scan-progress__segment ${
              i < filledSegments ? "scan-progress__segment--filled" : ""
            } ${
              i >= segments * 0.8 && i < filledSegments
                ? "scan-progress__segment--red"
                : ""
            }`}
          />
        ))}
      </div>
    </div>
  );
}

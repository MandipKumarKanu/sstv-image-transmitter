export function ImagePreview({
  previewUrl,
  currentLine,
  totalLines,
  isTransmitting,
}) {
  return (
    <div className="image-preview">
      {previewUrl ? (
        <>
          <img
            src={previewUrl}
            alt="SSTV preview"
            className="image-preview__img"
            draggable={false}
          />
          {isTransmitting && totalLines > 0 && (
            <div
              className="image-preview__scanline"
              style={{ top: `${(currentLine / totalLines) * 100}%` }}
            />
          )}
        </>
      ) : (
        <div className="image-preview__placeholder">
          <div className="image-preview__placeholder-text phosphor-text">
            LOAD IMAGE
          </div>
          <div className="image-preview__placeholder-sub">
            click or drag &amp; drop
          </div>
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from "react";
import { MODES } from "./encoder/modes.js";
import { useImageLoader } from "./hooks/useImageLoader.js";
import { useEncoder } from "./hooks/useEncoder.js";
import { CrtOverlay } from "./components/CrtOverlay.jsx";
import { ImageDropZone } from "./components/ImageDropZone.jsx";
import { ImagePreview } from "./components/ImagePreview.jsx";
import { ModeSelector } from "./components/ModeSelector.jsx";
import { FitModeToggle } from "./components/FitModeToggle.jsx";
import { TransmitButton } from "./components/TransmitButton.jsx";
import { VuMeter } from "./components/VuMeter.jsx";
import { FrequencyDisplay } from "./components/FrequencyDisplay.jsx";
import { StatusPanel } from "./components/StatusPanel.jsx";
import { ScanProgress } from "./components/ScanProgress.jsx";
import "./styles/crt.css";
import "./styles/controls.css";
import "./styles/meter.css";
import "./styles/layout.css";

function App() {
  const {
    imageFile,
    processedImage,
    isProcessing,
    loadImage,
    fitMode,
    setFitMode,
  } = useImageLoader();
  const { status, progress, currentLine, transmit, stop, reset } = useEncoder();
  const [selectedModeId, setSelectedModeId] = useState("MARTIN_M1");
  const mode = MODES[selectedModeId];

  const isActive = status === "transmitting" || status === "encoding";

  useEffect(() => {
    if (imageFile) {
      loadImage(imageFile, mode.width, mode.height, fitMode);
    }
  }, [selectedModeId, fitMode]);

  const handleFileDrop = (file) => {
    if (status === "complete") {
      reset();
    }
    loadImage(file, mode.width, mode.height, fitMode);
  };

  const handleTransmit = () => {
    if (processedImage) {
      transmit(processedImage, mode);
    }
  };

  return (
    <div className="app-shell">
      <CrtOverlay />

      <header className="app-header">
        <div className="app-header__brand">
          <h1 className="phosphor-title">SSTV TRANSMITTER</h1>
          <span className="app-header__sub">SLOW SCAN TELEVISION ENCODER</span>
        </div>
        <div className="app-header__indicator">
          <span
            className={`power-led ${isActive ? "power-led--active" : ""}`}
          />
          <span className="power-led-label">{isActive ? "TX" : "RX"}</span>
        </div>
      </header>

      <main className="main-panel">
        <section className="image-panel crt-screen">
          <ImageDropZone onFileDrop={handleFileDrop} disabled={isActive}>
            <ImagePreview
              previewUrl={processedImage?.previewDataUrl}
              currentLine={currentLine}
              totalLines={mode.height}
              isTransmitting={status === "transmitting"}
            />
          </ImageDropZone>
        </section>

        <section className="control-panel">
          <div className="control-panel__section">
            <ModeSelector
              value={selectedModeId}
              onChange={setSelectedModeId}
              disabled={isActive}
            />
            <FitModeToggle
              value={fitMode}
              onChange={setFitMode}
              disabled={isActive}
            />
          </div>

          <div className="control-panel__section control-panel__meters">
            <VuMeter value={progress} isActive={isActive} />
            <FrequencyDisplay
              progress={progress}
              isTransmitting={status === "transmitting"}
            />
          </div>

          <div className="control-panel__section">
            <StatusPanel mode={mode} status={status} progress={progress} />
          </div>

          <div className="control-panel__section control-panel__transmit">
            <TransmitButton
              onClick={handleTransmit}
              onStop={stop}
              status={status}
              disabled={!processedImage || isProcessing}
            />
          </div>

          <div className="control-panel__section">
            <ScanProgress current={currentLine} total={mode.height} />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

import { useState, useCallback } from "react";
import { processImage } from "../image/imageProcessor.js";

export function useImageLoader() {
  const [imageFile, setImageFile] = useState(null);
  const [processedImage, setProcessedImage] = useState(null);
  const [fitMode, setFitMode] = useState("cover");
  const [isProcessing, setIsProcessing] = useState(false);

  const loadImage = useCallback(
    async (file, targetWidth, targetHeight, fit) => {
      setIsProcessing(true);
      setImageFile(file);
      try {
        const result = await processImage(file, targetWidth, targetHeight, fit);
        setProcessedImage(result);
      } catch (err) {
        console.error("Failed to process image:", err);
        setProcessedImage(null);
      }
      setIsProcessing(false);
    },
    [],
  );

  const clearImage = useCallback(() => {
    setImageFile(null);
    setProcessedImage(null);
  }, []);

  return {
    imageFile,
    processedImage,
    isProcessing,
    loadImage,
    clearImage,
    fitMode,
    setFitMode,
  };
}

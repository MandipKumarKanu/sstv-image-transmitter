export function processImage(
  source,
  targetWidth,
  targetHeight,
  fitMode = "cover",
) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(source);

    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext("2d");

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, targetWidth, targetHeight);

      if (fitMode === "cover") {
        const scale = Math.max(
          targetWidth / img.naturalWidth,
          targetHeight / img.naturalHeight,
        );
        const srcW = targetWidth / scale;
        const srcH = targetHeight / scale;
        const srcX = (img.naturalWidth - srcW) / 2;
        const srcY = (img.naturalHeight - srcH) / 2;
        ctx.drawImage(
          img,
          srcX,
          srcY,
          srcW,
          srcH,
          0,
          0,
          targetWidth,
          targetHeight,
        );
      } else {
        const scale = Math.min(
          targetWidth / img.naturalWidth,
          targetHeight / img.naturalHeight,
        );
        const dstW = img.naturalWidth * scale;
        const dstH = img.naturalHeight * scale;
        ctx.drawImage(
          img,
          (targetWidth - dstW) / 2,
          (targetHeight - dstH) / 2,
          dstW,
          dstH,
        );
      }

      const imageData = ctx.getImageData(0, 0, targetWidth, targetHeight);
      const previewDataUrl = canvas.toDataURL("image/png");

      URL.revokeObjectURL(url);

      resolve({
        rgbaData: imageData.data,
        width: targetWidth,
        height: targetHeight,
        previewDataUrl,
      });
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Failed to load image"));
    };

    img.src = url;
  });
}

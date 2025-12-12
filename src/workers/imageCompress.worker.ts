/**
 * Web Worker for image compression using Canvas API
 * Compresses image to max 400x400 with 0.8 quality JPEG
 */

self.onmessage = async (e: MessageEvent) => {
  const { file } = e.data;

  try {
    const bitmap = await createImageBitmap(file);

    const maxSize = 400;
    let width = bitmap.width;
    let height = bitmap.height;

    if (width > height) {
      if (width > maxSize) {
        height = (height / width) * maxSize;
        width = maxSize;
      }
    } else {
      if (height > maxSize) {
        width = (width / height) * maxSize;
        height = maxSize;
      }
    }

    const canvas = new OffscreenCanvas(width, height);
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      throw new Error('Failed to get canvas context');
    }

    ctx.drawImage(bitmap, 0, 0, width, height);

    const blob = await canvas.convertToBlob({
      type: 'image/jpeg',
      quality: 0.8
    });

    self.postMessage({ success: true, blob });
  } catch (error: any) {
    self.postMessage({ success: false, error: error.message });
  }
};

export {};

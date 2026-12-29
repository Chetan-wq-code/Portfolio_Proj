export const createPdfBlobUrl = (dataUrl) => {
  if (!dataUrl || typeof dataUrl !== 'string') return null;

  try {
    const commaIndex = dataUrl.indexOf(',');
    if (commaIndex === -1) return null;

    const base64 = dataUrl.slice(commaIndex + 1).replace(/\s/g, '');
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }

    return URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  } catch {
    return null;
  }
};

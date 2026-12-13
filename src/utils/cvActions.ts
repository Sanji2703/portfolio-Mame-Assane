import { PERSONAL_INFO } from '../data/portfolioData';

export async function downloadCvPdf(
  url: string = PERSONAL_INFO.cvPdfUrl,
  filename: string = PERSONAL_INFO.cvDownloadFilename
): Promise<boolean> {
  try {
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    const headerBytes = new Uint8Array(arrayBuffer.slice(0, 4));
    const signature = String.fromCharCode(...headerBytes);

    if (signature !== '%PDF') {
      throw new Error('Invalid PDF payload');
    }

    const pdfBlob = new Blob([arrayBuffer], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(pdfBlob);

    const anchor = document.createElement('a');
    anchor.href = blobUrl;
    anchor.download = filename;
    anchor.rel = 'noopener noreferrer';
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    window.setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 4000);

    return true;
  } catch {
    // Fallback: direct anchor download
    const fallbackAnchor = document.createElement('a');
    fallbackAnchor.href = url;
    fallbackAnchor.download = filename;
    fallbackAnchor.target = '_blank';
    fallbackAnchor.rel = 'noopener noreferrer';
    document.body.appendChild(fallbackAnchor);
    fallbackAnchor.click();
    document.body.removeChild(fallbackAnchor);
    return false;
  }
}

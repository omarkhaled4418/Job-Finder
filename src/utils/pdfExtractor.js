/**
 * PDF Text Extraction Utility
 * Uses pdf.js (pdfjs-dist) to extract readable text from uploaded PDF files.
 */

import * as pdfjsLib from 'pdfjs-dist';

// Use the bundled worker from pdfjs-dist
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.mjs',
  import.meta.url
).toString();

/**
 * Extract text content from a PDF file
 * @param {File|ArrayBuffer} source - PDF File object or ArrayBuffer
 * @returns {Promise<string>} Extracted text from all pages
 */
export async function extractTextFromPDF(source) {
  let data;

  if (source instanceof File) {
    const arrayBuffer = await source.arrayBuffer();
    data = new Uint8Array(arrayBuffer);
  } else if (source instanceof ArrayBuffer) {
    data = new Uint8Array(source);
  } else {
    throw new Error('Invalid source: expected a File or ArrayBuffer.');
  }

  const pdf = await pdfjsLib.getDocument({ data }).promise;
  const totalPages = pdf.numPages;
  const textParts = [];

  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const textContent = await page.getTextContent();
    const pageText = textContent.items
      .map((item) => ('str' in item ? item.str : ''))
      .join(' ');
    textParts.push(pageText.trim());
  }

  const fullText = textParts.join('\n\n');

  if (!fullText.trim()) {
    throw new Error('No readable text found in this PDF. The PDF may be image-based (scanned). Please paste your CV text manually instead.');
  }

  return fullText;
}

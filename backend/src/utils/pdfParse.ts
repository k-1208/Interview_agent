import { PDFParse } from "pdf-parse";

export async function parsePDFBuffer(buffer: Buffer): Promise<string> {
  const parser = new PDFParse({ data: buffer });
  
  try {
    const result = await parser.getText();
    return result.text;
  } finally {
    // Always clean up resources
    await parser.destroy();
  }
}

export async function parsePDFFromURL(url: string): Promise<string> {
  const parser = new PDFParse({ url });
  
  try {
    const result = await parser.getText();
    return result.text;
  } finally {
    await parser.destroy();
  }
}




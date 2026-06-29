import { Injectable } from '@nestjs/common';

@Injectable()
export class PdfService {
  async merge(buffers: Buffer[]): Promise<Buffer> {
    // PDF merging requires pdf-lib - add as dependency when needed
    throw new Error('PDF merging requires pdf-lib package. Install with: npm install pdf-lib');
  }

  async split(buffer: Buffer, pages: number[]): Promise<Buffer[]> {
    throw new Error('PDF splitting requires pdf-lib package. Install with: npm install pdf-lib');
  }

  async compress(buffer: Buffer, level: 'low' | 'medium' | 'high'): Promise<Buffer> {
    throw new Error('PDF compression requires pdf-lib package. Install with: npm install pdf-lib');
  }

  async toImages(buffer: Buffer): Promise<Buffer[]> {
    throw new Error('PDF to image requires pdf-poppler or similar. Install appropriate package.');
  }
}

import { Injectable } from '@nestjs/common';
import sharp from 'sharp';

@Injectable()
export class ImageService {
  async convert(
    buffer: Buffer,
    format: 'png' | 'jpeg' | 'webp' | 'avif' | 'tiff',
    quality: number = 90,
  ): Promise<Buffer> {
    let pipeline = sharp(buffer);

    switch (format) {
      case 'png':
        pipeline = pipeline.png({ quality });
        break;
      case 'jpeg':
        pipeline = pipeline.jpeg({ quality });
        break;
      case 'webp':
        pipeline = pipeline.webp({ quality });
        break;
      case 'avif':
        pipeline = pipeline.avif({ quality });
        break;
      case 'tiff':
        pipeline = pipeline.tiff({ quality });
        break;
    }

    return pipeline.toBuffer();
  }

  async resize(
    buffer: Buffer,
    width: number,
    height: number,
    fit: 'cover' | 'contain' | 'fill' | 'inside' | 'outside' = 'cover',
  ): Promise<Buffer> {
    return sharp(buffer).resize(width, height, { fit }).toBuffer();
  }

  async compress(buffer: Buffer, quality: number = 80): Promise<Buffer> {
    const metadata = await sharp(buffer).metadata();
    const format = metadata.format || 'jpeg';

    return this.convert(buffer, format as 'jpeg', quality);
  }

  async getMetadata(buffer: Buffer) {
    return sharp(buffer).metadata();
  }
}

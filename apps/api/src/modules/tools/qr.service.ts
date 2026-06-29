import { Injectable } from '@nestjs/common';

@Injectable()
export class QrService {
  async generateQr(
    content: string,
    options: {
      format?: 'png' | 'svg';
      size?: number;
      fgColor?: string;
      bgColor?: string;
      errorCorrection?: 'L' | 'M' | 'Q' | 'H';
    } = {},
  ) {
    return {
      content,
      options: {
        format: options.format || 'png',
        size: options.size || 300,
        fgColor: options.fgColor || '#000000',
        bgColor: options.bgColor || '#ffffff',
        errorCorrection: options.errorCorrection || 'H',
      },
      message: 'QR generation ready. Install qrcode package: npm install qrcode',
    };
  }
}

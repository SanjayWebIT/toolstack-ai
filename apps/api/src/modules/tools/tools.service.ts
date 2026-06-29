import { Injectable } from '@nestjs/common';

@Injectable()
export class ToolsService {
  listTools() {
    return {
      categories: [
        {
          id: 'image-tools',
          name: 'Image Tools',
          tools: [
            { id: 'image-converter', name: 'Image Converter', endpoint: '/api/v1/tools/image/convert' },
            { id: 'image-compressor', name: 'Image Compressor', endpoint: '/api/v1/tools/image/compress' },
            { id: 'image-resizer', name: 'Image Resizer', endpoint: '/api/v1/tools/image/resize' },
          ],
        },
        {
          id: 'pdf-tools',
          name: 'PDF Tools',
          tools: [
            { id: 'pdf-merge', name: 'Merge PDF', endpoint: '/api/v1/tools/pdf/merge' },
            { id: 'pdf-split', name: 'Split PDF', endpoint: '/api/v1/tools/pdf/split' },
            { id: 'pdf-compress', name: 'Compress PDF', endpoint: '/api/v1/tools/pdf/compress' },
          ],
        },
        {
          id: 'qr-tools',
          name: 'QR & Barcode',
          tools: [
            { id: 'qr-generator', name: 'QR Code Generator', endpoint: '/api/v1/tools/qr/generate' },
          ],
        },
      ],
    };
  }
}

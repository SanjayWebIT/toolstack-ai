import { Module } from '@nestjs/common';
import { ToolsController } from './tools.controller';
import { ToolsService } from './tools.service';
import { ImageService } from './image.service';
import { PdfService } from './pdf.service';
import { QrService } from './qr.service';

@Module({
  controllers: [ToolsController],
  providers: [ToolsService, ImageService, PdfService, QrService],
  exports: [ToolsService],
})
export class ToolsModule {}

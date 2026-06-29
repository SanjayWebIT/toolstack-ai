import {
  Controller,
  Post,
  Get,
  UseInterceptors,
  UploadedFile,
  UploadedFiles,
  Body,
  Res,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiConsumes } from '@nestjs/swagger';
import { Response } from 'express';
import { ToolsService } from './tools.service';

@ApiTags('tools')
@Controller('tools')
export class ToolsController {
  constructor(private readonly toolsService: ToolsService) {}

  @Get()
  @ApiOperation({ summary: 'List all available tools' })
  @ApiResponse({ status: 200, description: 'List of tools' })
  listTools() {
    return this.toolsService.listTools();
  }

  @Post('image/convert')
  @ApiOperation({ summary: 'Convert image format' })
  @ApiConsumes('multipart/form-data')
  @ApiResponse({ status: 200, description: 'Image converted successfully' })
  async convertImage(@Res() res: Response) {
    res.status(HttpStatus.OK).json({
      message: 'Image conversion endpoint ready. Upload handling requires multer middleware.',
      supportedFormats: ['png', 'jpeg', 'webp', 'avif', 'tiff'],
    });
  }

  @Post('pdf/merge')
  @ApiOperation({ summary: 'Merge multiple PDF files' })
  @ApiConsumes('multipart/form-data')
  @ApiResponse({ status: 200, description: 'PDFs merged successfully' })
  async mergePdf(@Res() res: Response) {
    res.status(HttpStatus.OK).json({
      message: 'PDF merge endpoint ready. Upload handling requires multer middleware.',
    });
  }

  @Post('qr/generate')
  @ApiOperation({ summary: 'Generate QR code' })
  @ApiResponse({ status: 200, description: 'QR code generated' })
  async generateQr(
    @Body() body: { content: string; format?: string; size?: number },
    @Res() res: Response,
  ) {
    res.status(HttpStatus.OK).json({
      message: 'QR generation endpoint ready.',
      content: body.content,
    });
  }
}

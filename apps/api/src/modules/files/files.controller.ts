import { Controller, Get, Post, Delete, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { FilesService } from './files.service';

@ApiTags('files')
@ApiBearerAuth()
@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Get()
  @ApiOperation({ summary: 'List user files' })
  @ApiResponse({ status: 200, description: 'List of files' })
  listFiles() {
    return this.filesService.listFiles();
  }

  @Post('upload')
  @ApiOperation({ summary: 'Upload a file' })
  @ApiResponse({ status: 201, description: 'File uploaded' })
  uploadFile() {
    return {
      message: 'File upload endpoint ready. Connect S3/R2 storage for file management.',
    };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a file' })
  @ApiResponse({ status: 200, description: 'File deleted' })
  deleteFile(@Param('id') id: string) {
    return this.filesService.deleteFile(id);
  }
}

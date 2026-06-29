'use client';

import { useState, useCallback } from 'react';
import { Image as ImageIcon, Download, Trash2, RefreshCw, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { FileDropzone } from '@/components/tools/file-dropzone';
import { ToolLayout } from '@/components/tools/tool-layout';
import { formatBytes } from '@/lib/utils';

type OutputFormat = 'png' | 'jpeg' | 'webp';

interface ConvertedFile {
  name: string;
  originalSize: number;
  convertedSize: number;
  url: string;
  format: OutputFormat;
}

export default function ImageConverterPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [outputFormat, setOutputFormat] = useState<OutputFormat>('webp');
  const [quality, setQuality] = useState<string>('90');
  const [converting, setConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [convertedFiles, setConvertedFiles] = useState<ConvertedFile[]>([]);

  const handleFilesAdded = useCallback((newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
    setConvertedFiles([]);
  }, []);

  const handleFileRemoved = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const convertImages = async () => {
    if (files.length === 0) {
      toast.error('Please add at least one image file');
      return;
    }

    setConverting(true);
    setProgress(0);
    setConvertedFiles([]);

    const results: ConvertedFile[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        const converted = await convertSingleImage(file, outputFormat, parseInt(quality) / 100);
        results.push(converted);
        setProgress(((i + 1) / files.length) * 100);
      } catch (error) {
        toast.error(`Failed to convert ${file.name}`);
      }
    }

    setConvertedFiles(results);
    setConverting(false);
    if (results.length > 0) {
      toast.success(`Successfully converted ${results.length} image(s)`);
    }
  };

  const downloadFile = (file: ConvertedFile) => {
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    link.click();
  };

  const downloadAll = () => {
    convertedFiles.forEach((file) => downloadFile(file));
  };

  const reset = () => {
    convertedFiles.forEach((file) => URL.revokeObjectURL(file.url));
    setFiles([]);
    setConvertedFiles([]);
    setProgress(0);
  };

  return (
    <ToolLayout
      title="Image Converter"
      description="Convert images between PNG, JPG, and WebP formats with quality control"
      badge="Free"
      gradient="from-pink-500 to-rose-500"
      icon={<ImageIcon className="h-5 w-5 text-white" />}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6">
              <FileDropzone
                files={files}
                onFilesAdded={handleFilesAdded}
                onFileRemoved={handleFileRemoved}
                accept={{
                  'image/png': ['.png'],
                  'image/jpeg': ['.jpg', '.jpeg'],
                  'image/webp': ['.webp'],
                  'image/gif': ['.gif'],
                  'image/bmp': ['.bmp'],
                  'image/tiff': ['.tiff', '.tif'],
                }}
                maxFiles={20}
                maxSize={50 * 1024 * 1024}
                label="Drop images here or click to browse"
                description="PNG, JPG, WebP, GIF, BMP, TIFF"
              />
            </CardContent>
          </Card>

          {converting && (
            <Card>
              <CardContent className="p-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Converting images...</span>
                    <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
                  </div>
                  <Progress value={progress} />
                </div>
              </CardContent>
            </Card>
          )}

          {convertedFiles.length > 0 && (
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <h3 className="font-semibold">
                      {convertedFiles.length} file(s) converted
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={downloadAll}>
                      <Download className="h-4 w-4 mr-1" />
                      Download All
                    </Button>
                    <Button variant="ghost" size="sm" onClick={reset}>
                      <RefreshCw className="h-4 w-4 mr-1" />
                      Reset
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  {convertedFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 rounded-xl border bg-card p-3 group hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10 text-green-500">
                        <ImageIcon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{file.name}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">
                            {formatBytes(file.originalSize)}
                          </span>
                          <span className="text-xs text-muted-foreground">&rarr;</span>
                          <span className="text-xs font-medium text-green-500">
                            {formatBytes(file.convertedSize)}
                          </span>
                          {file.convertedSize < file.originalSize && (
                            <Badge variant="gradient" className="text-[10px] px-1.5">
                              -{Math.round((1 - file.convertedSize / file.originalSize) * 100)}%
                            </Badge>
                          )}
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => downloadFile(file)}
                      >
                        <Download className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold">Conversion Settings</h3>

              <div className="space-y-2">
                <Label>Output Format</Label>
                <Select value={outputFormat} onValueChange={(v) => setOutputFormat(v as OutputFormat)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="webp">WebP (Recommended)</SelectItem>
                    <SelectItem value="png">PNG</SelectItem>
                    <SelectItem value="jpeg">JPEG</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Quality</Label>
                <Select value={quality} onValueChange={setQuality}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="100">100% (Lossless)</SelectItem>
                    <SelectItem value="90">90% (High)</SelectItem>
                    <SelectItem value="80">80% (Good)</SelectItem>
                    <SelectItem value="60">60% (Medium)</SelectItem>
                    <SelectItem value="40">40% (Low)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                className="w-full"
                variant="gradient"
                size="lg"
                onClick={convertImages}
                disabled={files.length === 0 || converting}
              >
                {converting ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    Converting...
                  </>
                ) : (
                  <>
                    Convert {files.length > 0 ? `${files.length} Image(s)` : 'Images'}
                  </>
                )}
              </Button>

              {files.length > 0 && (
                <Button variant="ghost" size="sm" className="w-full" onClick={reset}>
                  <Trash2 className="h-4 w-4 mr-1" />
                  Clear All
                </Button>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3">About Image Converter</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Convert images between formats entirely in your browser. No upload required.</p>
                <ul className="space-y-1 list-disc list-inside">
                  <li>100% client-side processing</li>
                  <li>No file size limits for free users</li>
                  <li>Batch conversion support</li>
                  <li>Quality control</li>
                  <li>Files never leave your device</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ToolLayout>
  );
}

async function convertSingleImage(
  file: File,
  format: OutputFormat,
  quality: number,
): Promise<ConvertedFile> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    img.onload = () => {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      if (!ctx) {
        reject(new Error('Canvas context not available'));
        return;
      }

      ctx.drawImage(img, 0, 0);

      const mimeType = `image/${format}`;
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Conversion failed'));
            return;
          }

          const nameWithoutExt = file.name.replace(/\.[^.]+$/, '');
          const newName = `${nameWithoutExt}.${format === 'jpeg' ? 'jpg' : format}`;

          resolve({
            name: newName,
            originalSize: file.size,
            convertedSize: blob.size,
            url: URL.createObjectURL(blob),
            format,
          });
        },
        mimeType,
        quality,
      );
    };

    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = URL.createObjectURL(file);
  });
}

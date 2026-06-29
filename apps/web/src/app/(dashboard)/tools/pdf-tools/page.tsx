'use client';

import { useState, useCallback } from 'react';
import { FileText, Download, Trash2, RefreshCw, Merge, Scissors, FileDown, ImageIcon } from 'lucide-react';
import { toast } from 'sonner';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileDropzone } from '@/components/tools/file-dropzone';
import { ToolLayout } from '@/components/tools/tool-layout';
import { formatBytes } from '@/lib/utils';

type PDFAction = 'merge' | 'split' | 'compress' | 'to-image';

const actions: { id: PDFAction; label: string; icon: React.ElementType; description: string }[] = [
  { id: 'merge', label: 'Merge', icon: Merge, description: 'Combine multiple PDFs into one' },
  { id: 'split', label: 'Split', icon: Scissors, description: 'Split a PDF into separate pages' },
  { id: 'compress', label: 'Compress', icon: FileDown, description: 'Reduce PDF file size' },
  { id: 'to-image', label: 'To Image', icon: ImageIcon, description: 'Convert PDF pages to images' },
];

export default function PDFToolsPage() {
  const [activeAction, setActiveAction] = useState<PDFAction>('merge');
  const [files, setFiles] = useState<File[]>([]);
  const [processing, setProcessing] = useState(false);

  const handleFilesAdded = useCallback((newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
  }, []);

  const handleFileRemoved = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const processFiles = async () => {
    if (files.length === 0) {
      toast.error('Please add at least one PDF file');
      return;
    }

    setProcessing(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    setProcessing(false);
    toast.info('PDF processing requires the backend API. Connect to the NestJS server to enable full PDF processing.');
  };

  const reset = () => {
    setFiles([]);
  };

  return (
    <ToolLayout
      title="PDF Tools"
      description="Merge, split, compress, and convert PDF documents"
      badge="Pro"
      gradient="from-blue-500 to-cyan-500"
      icon={<FileText className="h-5 w-5 text-white" />}
    >
      <Tabs value={activeAction} onValueChange={(v) => { setActiveAction(v as PDFAction); reset(); }}>
        <TabsList className="grid grid-cols-4 w-full max-w-lg">
          {actions.map((action) => (
            <TabsTrigger key={action.id} value={action.id} className="gap-1.5">
              <action.icon className="h-4 w-4" />
              <span className="hidden sm:inline">{action.label}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {actions.map((action) => (
              <TabsContent key={action.id} value={action.id}>
                <Card>
                  <CardContent className="p-6">
                    <FileDropzone
                      files={files}
                      onFilesAdded={handleFilesAdded}
                      onFileRemoved={handleFileRemoved}
                      accept={{ 'application/pdf': ['.pdf'] }}
                      maxFiles={action.id === 'merge' ? 20 : 1}
                      maxSize={100 * 1024 * 1024}
                      multiple={action.id === 'merge'}
                      label={
                        action.id === 'merge'
                          ? 'Drop PDF files to merge'
                          : `Drop a PDF to ${action.label.toLowerCase()}`
                      }
                      description="PDF files only, up to 100MB"
                    />
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6 space-y-4">
                <h3 className="font-semibold">
                  {actions.find((a) => a.id === activeAction)?.label} Settings
                </h3>
                <p className="text-sm text-muted-foreground">
                  {actions.find((a) => a.id === activeAction)?.description}
                </p>

                {activeAction === 'merge' && (
                  <p className="text-xs text-muted-foreground">
                    Files will be merged in the order shown. Drag to reorder.
                  </p>
                )}

                {activeAction === 'compress' && (
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>Compression levels:</p>
                    <ul className="space-y-1 list-disc list-inside">
                      <li>Low: Minimal quality loss</li>
                      <li>Medium: Balanced</li>
                      <li>High: Maximum compression</li>
                    </ul>
                  </div>
                )}

                <Button
                  className="w-full"
                  variant="gradient"
                  size="lg"
                  onClick={processFiles}
                  disabled={files.length === 0 || processing}
                >
                  {processing ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      {actions.find((a) => a.id === activeAction)?.label}{' '}
                      {files.length > 0 ? `${files.length} PDF(s)` : 'PDF'}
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
                <h3 className="font-semibold mb-3">About PDF Tools</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>Professional PDF manipulation tools for all your document needs.</p>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Merge multiple PDFs into one</li>
                    <li>Split PDFs by page range</li>
                    <li>Compress for smaller file sizes</li>
                    <li>Convert PDF pages to images</li>
                    <li>Secure and private processing</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Tabs>
    </ToolLayout>
  );
}

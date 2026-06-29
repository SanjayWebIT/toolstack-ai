'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { QrCode, Download, Copy, RefreshCw, Link as LinkIcon, Mail, Phone, Wifi, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
import QRCode from 'qrcode';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ToolLayout } from '@/components/tools/tool-layout';

type QRType = 'url' | 'text' | 'email' | 'phone' | 'wifi';

const qrTypes: { id: QRType; label: string; icon: React.ElementType }[] = [
  { id: 'url', label: 'URL', icon: LinkIcon },
  { id: 'text', label: 'Text', icon: MessageSquare },
  { id: 'email', label: 'Email', icon: Mail },
  { id: 'phone', label: 'Phone', icon: Phone },
  { id: 'wifi', label: 'WiFi', icon: Wifi },
];

export default function QRGeneratorPage() {
  const [qrType, setQrType] = useState<QRType>('url');
  const [content, setContent] = useState('https://toolstack.ai');
  const [email, setEmail] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [phone, setPhone] = useState('');
  const [wifiSsid, setWifiSsid] = useState('');
  const [wifiPassword, setWifiPassword] = useState('');
  const [wifiEncryption, setWifiEncryption] = useState('WPA');
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [size, setSize] = useState('300');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const getQRContent = useCallback((): string => {
    switch (qrType) {
      case 'url':
      case 'text':
        return content;
      case 'email':
        return `mailto:${email}?subject=${encodeURIComponent(emailSubject)}`;
      case 'phone':
        return `tel:${phone}`;
      case 'wifi':
        return `WIFI:T:${wifiEncryption};S:${wifiSsid};P:${wifiPassword};;`;
      default:
        return content;
    }
  }, [qrType, content, email, emailSubject, phone, wifiEncryption, wifiSsid, wifiPassword]);

  useEffect(() => {
    const generateQR = async () => {
      const qrContent = getQRContent();
      if (!qrContent) return;

      try {
        const dataUrl = await QRCode.toDataURL(qrContent, {
          width: parseInt(size),
          margin: 2,
          color: {
            dark: fgColor,
            light: bgColor,
          },
          errorCorrectionLevel: 'H',
        });
        setQrDataUrl(dataUrl);
      } catch {
        setQrDataUrl('');
      }
    };

    const debounce = setTimeout(generateQR, 300);
    return () => clearTimeout(debounce);
  }, [getQRContent, fgColor, bgColor, size]);

  const downloadQR = async (format: 'png' | 'svg') => {
    const qrContent = getQRContent();
    if (!qrContent) return;

    try {
      if (format === 'svg') {
        const svgString = await QRCode.toString(qrContent, {
          type: 'svg',
          width: parseInt(size),
          margin: 2,
          color: { dark: fgColor, light: bgColor },
          errorCorrectionLevel: 'H',
        });
        const blob = new Blob([svgString], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'qrcode.svg';
        link.click();
        URL.revokeObjectURL(url);
      } else {
        const dataUrl = await QRCode.toDataURL(qrContent, {
          width: parseInt(size) * 2,
          margin: 2,
          color: { dark: fgColor, light: bgColor },
          errorCorrectionLevel: 'H',
        });
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = 'qrcode.png';
        link.click();
      }
      toast.success(`QR code downloaded as ${format.toUpperCase()}`);
    } catch {
      toast.error('Failed to download QR code');
    }
  };

  const copyToClipboard = async () => {
    if (!qrDataUrl) return;
    try {
      const response = await fetch(qrDataUrl);
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob }),
      ]);
      toast.success('QR code copied to clipboard');
    } catch {
      toast.error('Failed to copy to clipboard');
    }
  };

  return (
    <ToolLayout
      title="QR Code Generator"
      description="Create customizable QR codes for URLs, text, email, phone, and WiFi"
      badge="Free"
      gradient="from-violet-500 to-purple-500"
      icon={<QrCode className="h-5 w-5 text-white" />}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6">
              <Tabs value={qrType} onValueChange={(v) => setQrType(v as QRType)}>
                <TabsList className="grid grid-cols-5 w-full">
                  {qrTypes.map((type) => (
                    <TabsTrigger key={type.id} value={type.id} className="gap-1.5">
                      <type.icon className="h-4 w-4" />
                      <span className="hidden sm:inline">{type.label}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>

                <div className="mt-6">
                  <TabsContent value="url">
                    <div className="space-y-2">
                      <Label>URL</Label>
                      <Input
                        placeholder="https://example.com"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                      />
                    </div>
                  </TabsContent>

                  <TabsContent value="text">
                    <div className="space-y-2">
                      <Label>Text Content</Label>
                      <Textarea
                        placeholder="Enter your text..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows={4}
                      />
                    </div>
                  </TabsContent>

                  <TabsContent value="email">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Email Address</Label>
                        <Input
                          placeholder="user@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Subject (optional)</Label>
                        <Input
                          placeholder="Email subject"
                          value={emailSubject}
                          onChange={(e) => setEmailSubject(e.target.value)}
                        />
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="phone">
                    <div className="space-y-2">
                      <Label>Phone Number</Label>
                      <Input
                        placeholder="+1 (555) 123-4567"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </TabsContent>

                  <TabsContent value="wifi">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Network Name (SSID)</Label>
                        <Input
                          placeholder="My WiFi Network"
                          value={wifiSsid}
                          onChange={(e) => setWifiSsid(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Password</Label>
                        <Input
                          type="password"
                          placeholder="WiFi password"
                          value={wifiPassword}
                          onChange={(e) => setWifiPassword(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Encryption</Label>
                        <Select value={wifiEncryption} onValueChange={setWifiEncryption}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="WPA">WPA/WPA2</SelectItem>
                            <SelectItem value="WEP">WEP</SelectItem>
                            <SelectItem value="nopass">None</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Customization</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Foreground Color</Label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={fgColor}
                      onChange={(e) => setFgColor(e.target.value)}
                      className="h-10 w-14 rounded-lg border cursor-pointer"
                    />
                    <Input
                      value={fgColor}
                      onChange={(e) => setFgColor(e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Background Color</Label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="h-10 w-14 rounded-lg border cursor-pointer"
                    />
                    <Input
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Size (px)</Label>
                  <Select value={size} onValueChange={setSize}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="200">200x200</SelectItem>
                      <SelectItem value="300">300x300</SelectItem>
                      <SelectItem value="400">400x400</SelectItem>
                      <SelectItem value="600">600x600</SelectItem>
                      <SelectItem value="800">800x800</SelectItem>
                      <SelectItem value="1024">1024x1024</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Preview</h3>
              <div className="flex items-center justify-center p-4 rounded-xl bg-white border min-h-[280px]">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt="QR Code"
                    className="max-w-full h-auto rounded"
                    style={{ imageRendering: 'pixelated' }}
                  />
                ) : (
                  <p className="text-sm text-muted-foreground">Enter content to generate QR code</p>
                )}
              </div>
              <canvas ref={canvasRef} className="hidden" />

              <div className="flex flex-col gap-2 mt-4">
                <Button variant="gradient" className="w-full" onClick={() => downloadQR('png')}>
                  <Download className="h-4 w-4 mr-1" />
                  Download PNG
                </Button>
                <Button variant="outline" className="w-full" onClick={() => downloadQR('svg')}>
                  <Download className="h-4 w-4 mr-1" />
                  Download SVG
                </Button>
                <Button variant="ghost" className="w-full" onClick={copyToClipboard}>
                  <Copy className="h-4 w-4 mr-1" />
                  Copy to Clipboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ToolLayout>
  );
}

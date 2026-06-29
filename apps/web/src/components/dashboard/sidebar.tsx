'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Layers,
  LayoutDashboard,
  Image,
  FileText,
  QrCode,
  UserCircle,
  Receipt,
  Sparkles,
  Settings,
  CreditCard,
  FolderOpen,
  BarChart3,
  Users,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Search,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

const sidebarItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { type: 'separator' as const, label: 'Tools' },
  { label: 'Image Tools', href: '/tools/image-converter', icon: Image },
  { label: 'PDF Tools', href: '/tools/pdf-tools', icon: FileText },
  { label: 'QR & Barcode', href: '/tools/qr-generator', icon: QrCode },
  { label: 'Resume Builder', href: '/tools/resume-builder', icon: UserCircle },
  { label: 'Invoice Generator', href: '/tools/invoice-generator', icon: Receipt },
  { label: 'AI Tools', href: '/tools/ai-tools', icon: Sparkles },
  { type: 'separator' as const, label: 'Workspace' },
  { label: 'My Files', href: '/files', icon: FolderOpen },
  { label: 'Team', href: '/team', icon: Users },
  { label: 'Analytics', href: '/analytics', icon: BarChart3 },
  { type: 'separator' as const, label: 'Account' },
  { label: 'Billing', href: '/billing', icon: CreditCard },
  { label: 'Settings', href: '/settings', icon: Settings },
  { label: 'Help', href: '/help', icon: HelpCircle },
] as const;

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        'fixed top-0 left-0 z-40 h-full border-r bg-card/50 backdrop-blur-xl transition-all duration-300 flex flex-col',
        collapsed ? 'w-[68px]' : 'w-64',
      )}
    >
      <div className="flex h-16 items-center justify-between px-4 border-b">
        <Link href="/" className="flex items-center gap-2.5 overflow-hidden">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary via-purple-500 to-pink-500">
            <Layers className="h-5 w-5 text-white" />
          </div>
          {!collapsed && (
            <span className="text-lg font-bold tracking-tight whitespace-nowrap">
              ToolStack<span className="gradient-text ml-0.5">AI</span>
            </span>
          )}
        </Link>
      </div>

      <ScrollArea className="flex-1 py-4">
        <nav className="space-y-1 px-3">
          {sidebarItems.map((item, index) => {
            if ('type' in item && item.type === 'separator') {
              return (
                <div key={index} className="pt-4 pb-2">
                  {!collapsed && (
                    <span className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      {item.label}
                    </span>
                  )}
                  {collapsed && <div className="h-px bg-border mx-2" />}
                </div>
              );
            }

            if (!('href' in item)) return null;

            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground',
                  collapsed && 'justify-center px-2',
                )}
              >
                <item.icon className={cn('h-4.5 w-4.5 shrink-0', isActive && 'text-primary')} />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      <div className="border-t p-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className={cn('w-full', collapsed ? 'justify-center' : 'justify-start')}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4" />
              <span>Collapse</span>
            </>
          )}
        </Button>
      </div>
    </aside>
  );
}

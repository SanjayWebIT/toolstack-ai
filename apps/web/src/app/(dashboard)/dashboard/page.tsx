'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Image,
  FileText,
  QrCode,
  UserCircle,
  Receipt,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Files,
  Clock,
  Zap,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { toolCategories } from '@/config/site';

const iconMap: Record<string, React.ElementType> = {
  Image, FileText, QrCode, UserCircle, Receipt, Sparkles,
};

const stats = [
  { label: 'Files Processed', value: '1,234', change: '+12%', icon: Files },
  { label: 'Tools Used', value: '18', change: '+3', icon: Zap },
  { label: 'Time Saved', value: '45h', change: '+8h', icon: Clock },
  { label: 'Storage Used', value: '2.4 GB', change: '24%', icon: TrendingUp },
];

const recentActivity = [
  { action: 'Converted 5 images to WebP', tool: 'Image Converter', time: '2 min ago' },
  { action: 'Merged 3 PDF documents', tool: 'PDF Tools', time: '15 min ago' },
  { action: 'Generated QR code for website', tool: 'QR Generator', time: '1 hour ago' },
  { action: 'Created professional resume', tool: 'Resume Builder', time: '3 hours ago' },
  { action: 'Compressed 12 images', tool: 'Image Compressor', time: 'Yesterday' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
        <p className="text-muted-foreground mt-1">
          Here&apos;s an overview of your workspace activity.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <stat.icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-3">
                  <Badge variant="gradient" className="text-xs">
                    {stat.change}
                  </Badge>
                  <span className="text-xs text-muted-foreground">vs last month</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Quick Access Tools</h2>
          <Button variant="ghost" size="sm" className="group" asChild>
            <Link href="/tools">
              View All
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {toolCategories.map((category, index) => {
            const Icon = iconMap[category.icon] || Sparkles;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Link href={category.tools[0].href}>
                  <Card className="hover:shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer group">
                    <CardContent className="p-4 text-center">
                      <div
                        className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${category.color} shadow-lg mb-3 group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <p className="text-sm font-medium">{category.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {category.tools.length} tools
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-muted-foreground">{activity.tool}</span>
                      <span className="text-xs text-muted-foreground">&middot;</span>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Usage Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Storage</span>
                <span className="text-sm text-muted-foreground">2.4 GB / 10 GB</span>
              </div>
              <Progress value={24} />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">AI Credits</span>
                <span className="text-sm text-muted-foreground">67 / 100</span>
              </div>
              <Progress value={67} />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">API Calls</span>
                <span className="text-sm text-muted-foreground">340 / 1,000</span>
              </div>
              <Progress value={34} />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Conversions Today</span>
                <span className="text-sm text-muted-foreground">3 / 5</span>
              </div>
              <Progress value={60} />
            </div>
            <Button variant="outline" size="sm" className="w-full" asChild>
              <Link href="/billing">Upgrade Plan for More</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

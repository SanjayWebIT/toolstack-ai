'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight,
  Sparkles,
  Image,
  FileText,
  QrCode,
  UserCircle,
  Receipt,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const floatingTools = [
  { icon: Image, label: 'Image', color: 'from-pink-500 to-rose-500', delay: 0 },
  { icon: FileText, label: 'PDF', color: 'from-blue-500 to-cyan-500', delay: 0.1 },
  { icon: QrCode, label: 'QR Code', color: 'from-violet-500 to-purple-500', delay: 0.2 },
  { icon: UserCircle, label: 'Resume', color: 'from-emerald-500 to-green-500', delay: 0.3 },
  { icon: Receipt, label: 'Invoice', color: 'from-amber-500 to-orange-500', delay: 0.4 },
  { icon: Zap, label: 'AI', color: 'from-indigo-500 to-blue-500', delay: 0.5 },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 dotted-bg opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[120px] animate-glow" />
      <div className="absolute top-40 right-1/4 w-96 h-96 bg-purple-500/15 rounded-full blur-[120px] animate-glow delay-1000" />

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="flex flex-col items-center text-center pt-20 pb-24 lg:pt-32 lg:pb-36">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge
              variant="gradient"
              className="mb-6 px-4 py-1.5 text-sm font-medium gap-1.5 cursor-pointer hover:scale-105 transition-transform"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Now with AI-Powered Tools
              <ArrowRight className="h-3 w-3" />
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight max-w-4xl text-balance leading-[1.1]"
          >
            One Platform.{' '}
            <span className="gradient-text">100+ Professional</span>{' '}
            Online Tools.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl text-balance leading-relaxed"
          >
            Convert files, manage PDFs, generate QR & barcodes, build ATS-friendly resumes,
            create GST invoices, and supercharge productivity with AI-powered cloud
            tools&mdash;all from one modern, secure, lightning-fast platform.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 mt-10"
          >
            <Button size="xl" variant="gradient" className="group" asChild>
              <Link href="/dashboard">
                Start for Free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button size="xl" variant="outline" className="group" asChild>
              <Link href="/tools">
                Explore All Tools
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-6 flex items-center gap-6 text-sm text-muted-foreground"
          >
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              Free forever plan
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              No credit card required
            </span>
            <span className="flex items-center gap-1.5 hidden sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              Enterprise ready
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-20 grid grid-cols-3 sm:grid-cols-6 gap-4 max-w-2xl w-full"
          >
            {floatingTools.map((tool) => (
              <motion.div
                key={tool.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.6 + tool.delay }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="flex flex-col items-center gap-2 cursor-pointer"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${tool.color} shadow-lg transition-shadow hover:shadow-xl`}
                >
                  <tool.icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-xs font-medium text-muted-foreground">{tool.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

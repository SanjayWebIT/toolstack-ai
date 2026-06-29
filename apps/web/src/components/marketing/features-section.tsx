'use client';

import { motion } from 'framer-motion';
import {
  Zap,
  Shield,
  Globe,
  Cpu,
  Cloud,
  Lock,
  Palette,
  Code2,
  Smartphone,
  BarChart3,
  Users,
  Infinity,
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized for speed with edge computing and smart caching. Process files in seconds.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'SOC 2 compliant, end-to-end encryption, automatic file deletion after processing.',
  },
  {
    icon: Cpu,
    title: 'AI-Powered',
    description: 'Leverage GPT-4, Claude, and Gemini for intelligent document processing and content generation.',
  },
  {
    icon: Cloud,
    title: 'Cloud Native',
    description: 'Built on modern cloud infrastructure with auto-scaling, redundancy, and 99.99% uptime.',
  },
  {
    icon: Code2,
    title: 'Developer API',
    description: 'RESTful API with SDKs for Python, Node.js, Go, and more. Integrate tools into your workflow.',
  },
  {
    icon: Palette,
    title: 'White Label Ready',
    description: 'Custom branding, domains, and themes. Offer tools under your own brand to your customers.',
  },
  {
    icon: Globe,
    title: 'Multi-Language',
    description: 'Available in 20+ languages with RTL support. Serve users worldwide in their native language.',
  },
  {
    icon: Smartphone,
    title: 'Mobile First',
    description: 'Responsive design that works perfectly on any device. Native-like experience on mobile.',
  },
  {
    icon: Users,
    title: 'Team Workspaces',
    description: 'Collaborate with your team. Shared projects, permissions, billing, and analytics.',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Track usage, monitor performance, and gain insights with real-time analytics.',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    description: 'GDPR compliant. Files are processed securely and automatically deleted. No data mining.',
  },
  {
    icon: Infinity,
    title: 'Unlimited Scalability',
    description: 'From solo users to enterprises with millions of requests. Scale without limits.',
  },
];

export function FeaturesSection() {
  return (
    <section className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-muted/30" />
      <div className="container mx-auto px-4 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            Built for the{' '}
            <span className="gradient-text">modern web</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Enterprise-grade infrastructure powering every tool. Security, speed, and
            scalability are built into the foundation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative p-6 rounded-2xl border bg-card/50 backdrop-blur-sm hover:bg-card hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

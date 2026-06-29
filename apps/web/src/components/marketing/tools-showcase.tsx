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
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toolCategories } from '@/config/site';

const iconMap: Record<string, React.ElementType> = {
  Image,
  FileText,
  QrCode,
  UserCircle,
  Receipt,
  Sparkles,
};

export function ToolsShowcase() {
  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            100+ tools,{' '}
            <span className="gradient-text">one platform</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            From image conversion to AI-powered content generation. Every tool you need,
            beautifully integrated.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {toolCategories.map((category, index) => {
            const Icon = iconMap[category.icon] || Sparkles;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border bg-card hover:shadow-xl hover:shadow-primary/5 transition-all duration-500"
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${category.color}`} />
                <div className="p-6">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${category.color} shadow-lg mb-4`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{category.description}</p>

                  <div className="space-y-2">
                    {category.tools.slice(0, 3).map((tool) => (
                      <Link
                        key={tool.id}
                        href={tool.href}
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group/link"
                      >
                        <span className="h-1 w-1 rounded-full bg-primary" />
                        {tool.name}
                        <ArrowRight className="h-3 w-3 ml-auto opacity-0 group-hover/link:opacity-100 transition-opacity" />
                      </Link>
                    ))}
                    {category.tools.length > 3 && (
                      <p className="text-xs text-muted-foreground">
                        +{category.tools.length - 3} more tools
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button size="lg" variant="outline" className="group" asChild>
            <Link href="/tools">
              Explore All 100+ Tools
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

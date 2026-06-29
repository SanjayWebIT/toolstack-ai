'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Search,
  Image,
  FileText,
  QrCode,
  UserCircle,
  Receipt,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toolCategories } from '@/config/site';

const iconMap: Record<string, React.ElementType> = {
  Image, FileText, QrCode, UserCircle, Receipt, Sparkles,
};

export default function ToolsPage() {
  const [search, setSearch] = useState('');

  const filteredCategories = toolCategories
    .map((category) => ({
      ...category,
      tools: category.tools.filter(
        (tool) =>
          tool.name.toLowerCase().includes(search.toLowerCase()) ||
          tool.description.toLowerCase().includes(search.toLowerCase()),
      ),
    }))
    .filter((category) => category.tools.length > 0);

  const totalTools = toolCategories.reduce((acc, cat) => acc + cat.tools.length, 0);

  return (
    <div className="container mx-auto px-4 lg:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <Badge variant="gradient" className="mb-4">
          {totalTools}+ Tools Available
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          All <span className="gradient-text">Tools</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          Browse our complete collection of professional online tools. Every tool is
          designed to be fast, secure, and easy to use.
        </p>

        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tools..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </motion.div>

      <div className="space-y-12">
        {filteredCategories.map((category, catIndex) => {
          const Icon = iconMap[category.icon] || Sparkles;
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: catIndex * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${category.color}`}
                >
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">{category.name}</h2>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.tools.map((tool) => (
                  <Link key={tool.id} href={tool.href}>
                    <div className="group flex items-start gap-4 p-4 rounded-xl border bg-card hover:bg-muted/50 hover:shadow-md transition-all duration-200">
                      <div className="flex-1">
                        <h3 className="font-medium group-hover:text-primary transition-colors">
                          {tool.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {tool.description}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-1 shrink-0" />
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredCategories.length === 0 && (
        <div className="text-center py-16">
          <p className="text-lg text-muted-foreground">No tools match your search.</p>
        </div>
      )}
    </div>
  );
}

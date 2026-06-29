'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { pricingPlans } from '@/config/site';

export function PricingSection() {
  const [yearly, setYearly] = useState(true);

  return (
    <section className="py-24 lg:py-32 relative" id="pricing">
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
            Simple,{' '}
            <span className="gradient-text">transparent</span>{' '}
            pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Start free, upgrade when you need more. No hidden fees, no surprises.
          </p>

          <div className="flex items-center justify-center gap-3 mt-8">
            <Label
              htmlFor="billing-toggle"
              className={cn('text-sm cursor-pointer', !yearly && 'text-foreground', yearly && 'text-muted-foreground')}
            >
              Monthly
            </Label>
            <Switch id="billing-toggle" checked={yearly} onCheckedChange={setYearly} />
            <Label
              htmlFor="billing-toggle"
              className={cn('text-sm cursor-pointer', yearly && 'text-foreground', !yearly && 'text-muted-foreground')}
            >
              Yearly
            </Label>
            {yearly && (
              <Badge variant="gradient" className="ml-2">
                Save 33%
              </Badge>
            )}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={cn(
                'relative flex flex-col rounded-2xl border bg-card p-6 transition-all duration-300 hover:shadow-lg',
                plan.popular && 'border-primary shadow-lg shadow-primary/10 scale-[1.02]',
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="shadow-lg">Most Popular</Badge>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
              </div>

              <div className="mb-6">
                {plan.price.monthly === 0 && plan.name === 'Free' ? (
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">$0</span>
                    <span className="text-muted-foreground">/forever</span>
                  </div>
                ) : plan.price.monthly === 0 ? (
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">Custom</span>
                  </div>
                ) : (
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">
                      ${yearly ? Math.round(plan.price.yearly / 12) : plan.price.monthly}
                    </span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                )}
                {yearly && plan.price.yearly > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Billed ${plan.price.yearly}/year
                  </p>
                )}
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? 'gradient' : 'outline'}
                className="w-full group"
                asChild
              >
                <Link href={plan.name === 'Enterprise' ? '/contact' : '/signup'}>
                  {plan.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

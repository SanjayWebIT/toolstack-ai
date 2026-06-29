import { Injectable } from '@nestjs/common';

@Injectable()
export class BillingService {
  listPlans() {
    return {
      plans: [
        { id: 'free', name: 'Free', price: { monthly: 0, yearly: 0 } },
        { id: 'pro', name: 'Pro', price: { monthly: 12, yearly: 96 } },
        { id: 'business', name: 'Business', price: { monthly: 39, yearly: 312 } },
        { id: 'enterprise', name: 'Enterprise', price: { monthly: 0, yearly: 0, custom: true } },
      ],
    };
  }

  getSubscription() {
    return {
      plan: 'free',
      status: 'active',
      message: 'Billing service ready. Connect Stripe for payment processing.',
    };
  }

  createCheckout(planId: string, billingCycle: 'monthly' | 'yearly') {
    return {
      planId,
      billingCycle,
      message: 'Checkout endpoint ready. Connect Stripe to create checkout sessions.',
    };
  }
}

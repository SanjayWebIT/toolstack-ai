import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { BillingService } from './billing.service';

@ApiTags('billing')
@ApiBearerAuth()
@Controller('billing')
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @Get('plans')
  @ApiOperation({ summary: 'List available plans' })
  @ApiResponse({ status: 200, description: 'Available subscription plans' })
  listPlans() {
    return this.billingService.listPlans();
  }

  @Get('subscription')
  @ApiOperation({ summary: 'Get current subscription' })
  @ApiResponse({ status: 200, description: 'Current subscription details' })
  getSubscription() {
    return this.billingService.getSubscription();
  }

  @Post('checkout')
  @ApiOperation({ summary: 'Create checkout session' })
  @ApiResponse({ status: 201, description: 'Checkout session created' })
  createCheckout(@Body() body: { planId: string; billingCycle: 'monthly' | 'yearly' }) {
    return this.billingService.createCheckout(body.planId, body.billingCycle);
  }
}

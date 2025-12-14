"use client";

import DashboardLayout from "@/components/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function BillingPage() {
  const proPlanFeatures = [
    "Full NHLC Reporting Suite",
    "Unlimited Inventory Tracking",
    "Unlimited Sales Records",
    "Priority Support",
  ];

  const starterPlanFeatures = [
    "Basic NHLC Reporting",
    "Up to 500 Inventory Items",
    "Up to 1000 Sales/Month",
    "Standard Support",
  ];

  return (
    <DashboardLayout>
      <div className="p-8 space-y-6">
        {/* Current Subscription Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Subscription Plan</CardTitle>
            <CardDescription className="text-base">
              You are currently on the Pro plan. Your trial ends in 8 days.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600 mb-4">
              To manage your billing details, visit the Stripe customer portal.
            </p>
            <Button>Manage Billing</Button>
          </CardContent>
        </Card>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pro Plan */}
          <Card className="border-2 border-primary relative">
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full">
                Current Plan
              </span>
            </div>
            <CardHeader>
              <CardTitle className="text-3xl">Pro</CardTitle>
              <div className="mt-4">
                <span className="text-5xl font-bold">$49</span>
                <span className="text-xl text-slate-600">/month</span>
              </div>
              <CardDescription className="text-base mt-4">
                For established shops needing full compliance and reporting.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                {proPlanFeatures.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
              <Button
                variant="secondary"
                className="w-full bg-slate-300 text-slate-700 hover:bg-slate-300 cursor-default"
                disabled
              >
                Your Current Plan
              </Button>
            </CardContent>
          </Card>

          {/* Starter Plan */}
          <Card className="border-2 border-slate-200">
            <CardHeader>
              <CardTitle className="text-3xl">Starter</CardTitle>
              <div className="mt-4">
                <span className="text-5xl font-bold">$29</span>
                <span className="text-xl text-slate-600">/month</span>
              </div>
              <CardDescription className="text-base mt-4">
                For new shops getting started with compliance.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                {starterPlanFeatures.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
              <Button className="w-full">Upgrade</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

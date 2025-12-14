"use client";

import Link from "next/link";
import Logo from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";

export default function OnboardingStep1() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Navigation */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 flex items-center px-6 z-10">
        <Logo className="w-11 h-11" />
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-8 px-4 flex items-center justify-center">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Tell us about your store</CardTitle>
            <CardDescription>This information is required for NHLC compliance.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="store_name">Store Name</Label>
                <Input
                  id="store_name"
                  type="text"
                  placeholder="My Awesome Smoke Shop"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="store_address">Store Address</Label>
                <Input
                  id="store_address"
                  type="text"
                  placeholder="123 Main St, Concord, NH 03301"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="license_number">NH Tobacco Retailer License Number</Label>
                <Input
                  id="license_number"
                  type="text"
                  placeholder="e.g., TRL-123456"
                  required
                />
              </div>

              <div className="flex justify-end pt-4">
                <Button type="submit" size="lg" asChild>
                  <Link href="/onboarding/step2">
                    Continue
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronRight, ChevronLeft, Package } from "lucide-react";

type Category = {
  id: string;
  label: string;
  checked: boolean;
};

export default function OnboardingStep3() {
  const [categories, setCategories] = useState<Category[]>([
    { id: "cigarettes", label: "Cigarettes", checked: true },
    { id: "cigars", label: "Cigars", checked: true },
    { id: "vapes", label: "Vapes", checked: true },
    { id: "disposable_vapes", label: "Disposable Vapes", checked: true },
    { id: "nicotine_pouches", label: "Nicotine Pouches", checked: false },
  ]);

  const toggleCategory = (id: string) => {
    setCategories(
      categories.map((cat) =>
        cat.id === id ? { ...cat, checked: !cat.checked } : cat
      )
    );
  };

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
            <CardTitle className="text-2xl">Select Product Categories</CardTitle>
            <CardDescription>Choose which tobacco products you sell.</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Info Box */}
            <div className="flex gap-4 items-start bg-slate-50 border border-slate-200 rounded-lg p-4 mb-6">
              <Package className="h-6 w-6 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-sm mb-1">Product Categories</h3>
                <p className="text-sm text-muted-foreground">Select what you sell.</p>
              </div>
            </div>

            <form className="space-y-6">
              {/* Category Checkboxes */}
              <div className="space-y-3">
                {categories.map((category) => (
                  <div
                    key={category.id}
                    className={`flex items-center space-x-4 p-4 border-2 rounded-lg transition-all cursor-pointer ${
                      category.checked
                        ? "border-primary bg-primary/5"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                    onClick={() => toggleCategory(category.id)}
                  >
                    <Checkbox
                      id={category.id}
                      checked={category.checked}
                      onCheckedChange={() => toggleCategory(category.id)}
                    />
                    <Label
                      htmlFor={category.id}
                      className="flex-1 cursor-pointer font-medium"
                    >
                      {category.label}
                    </Label>
                  </div>
                ))}
              </div>

              <hr className="my-6" />

              <div className="flex justify-between pt-4">
                <Button variant="outline" size="lg" asChild>
                  <Link href="/onboarding/step2">
                    <ChevronLeft className="mr-2 h-4 w-4" />
                    Back
                  </Link>
                </Button>
                <Button type="submit" size="lg" asChild>
                  <Link href="/dashboard">
                    Complete Setup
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

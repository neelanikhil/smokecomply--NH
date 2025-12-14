"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronRight, ChevronLeft, Plus, Truck } from "lucide-react";

type Supplier = {
  id: number;
  name: string;
  license: string;
};

export default function OnboardingStep2() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    { id: 1, name: "", license: "" },
  ]);

  const addSupplier = () => {
    setSuppliers([
      ...suppliers,
      { id: suppliers.length + 1, name: "", license: "" },
    ]);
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
            <CardTitle className="text-2xl">Add Your Suppliers</CardTitle>
            <CardDescription>Add NH-licensed wholesalers you purchase from.</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Info Box */}
            <div className="flex gap-4 items-start bg-slate-50 border border-slate-200 rounded-lg p-4 mb-6">
              <Truck className="h-6 w-6 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-sm mb-1">Licensed Wholesalers</h3>
                <p className="text-sm text-muted-foreground">Add your authorized suppliers.</p>
              </div>
            </div>

            <form className="space-y-6">
              {/* Supplier Fields */}
              <div className="space-y-4">
                {suppliers.map((supplier, index) => (
                  <div key={supplier.id} className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor={`wholesaler_name_${supplier.id}`}>
                        Wholesaler Name
                      </Label>
                      <Input
                        id={`wholesaler_name_${supplier.id}`}
                        type="text"
                        placeholder="e.g. ABC Tobacco Distributors"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`wholesaler_license_${supplier.id}`}>
                        License #
                      </Label>
                      <Input
                        id={`wholesaler_license_${supplier.id}`}
                        type="text"
                        placeholder="e.g. WS-67890"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={addSupplier}
                className="w-full"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Another Wholesaler
              </Button>

              <hr className="my-6" />

              <div className="flex justify-between pt-4">
                <Button variant="outline" size="lg" asChild>
                  <Link href="/onboarding/step1">
                    <ChevronLeft className="mr-2 h-4 w-4" />
                    Back
                  </Link>
                </Button>
                <Button type="submit" size="lg" asChild>
                  <Link href="/onboarding/step3">
                    Next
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

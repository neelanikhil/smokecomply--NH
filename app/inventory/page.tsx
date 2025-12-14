"use client";

import DashboardLayout from "@/components/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function InventoryPage() {
  return (
    <DashboardLayout>
      <div className="p-8 space-y-6">
        {/* Header Section */}
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Monthly Inventory</h2>
          <p className="text-slate-600">
            Reconcile inventory for NHLC compliance reporting.
          </p>
        </div>

        {/* Month Selector and Upload Button */}
        <div className="flex items-center justify-between">
          <Select defaultValue="december-2025">
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Select month" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="december-2025">December 2025</SelectItem>
              <SelectItem value="november-2025">November 2025</SelectItem>
              <SelectItem value="october-2025">October 2025</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Upload Invoice
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription className="text-xs font-medium text-slate-600">
                Opening (Dec 1)
              </CardDescription>
              <CardTitle className="text-3xl font-bold">0 units</CardTitle>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription className="text-xs font-medium text-slate-600">
                Purchases
              </CardDescription>
              <CardTitle className="text-3xl font-bold">0 units</CardTitle>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription className="text-xs font-medium text-slate-600">
                Sales
              </CardDescription>
              <CardTitle className="text-3xl font-bold">0 units</CardTitle>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription className="text-xs font-medium text-slate-600">
                Closing (Dec 01)
              </CardDescription>
              <CardTitle className="text-3xl font-bold">0 units</CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Inventory Table */}
        <Card>
          <CardContent className="p-6">
            {/* Table Header */}
            <div className="grid grid-cols-7 gap-4 pb-4 border-b border-slate-200 text-sm font-medium text-slate-600">
              <div>Product</div>
              <div>Category</div>
              <div>Opening</div>
              <div>Purchased</div>
              <div>Sold</div>
              <div>Closing</div>
              <div>Status</div>
            </div>

            {/* Empty State */}
            <div className="py-12 text-center text-slate-500">
              <p className="text-sm">No inventory data available for this period.</p>
              <p className="text-xs mt-2">Add products through sales entry or upload invoices to get started.</p>
            </div>

            {/* Footer Note */}
            <div className="mt-6 pt-6 border-t border-slate-200">
              <p className="text-sm text-slate-600">
                <span className="font-medium">Closing</span> = Opening + Purchased - Sold. This is your official inventory for the monthly report.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

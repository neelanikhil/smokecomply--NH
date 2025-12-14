"use client";

import DashboardLayout from "@/components/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  AlertCircle,
  Calendar,
  Package,
  CheckCircle,
  Download,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

export default function DashboardPage() {
  // Sample data
  const salesData = [
    { category: "Cigarettes", value: 900 },
    { category: "Cigars", value: 310 },
    { category: "Vapes", value: 550 },
    { category: "Disposables", value: 700 },
    { category: "Pouches", value: 180 },
  ];

  const maxValue = Math.max(...salesData.map((d) => d.value));

  return (
    <DashboardLayout>
      <div className="p-8 space-y-6">
        {/* Alert Banner */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-4">
          <div className="bg-amber-100 p-2 rounded-lg">
            <AlertCircle className="h-6 w-6 text-amber-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-amber-900">
              Your December 2025 report must be submitted by the 15th.
            </p>
          </div>
          <Button size="sm" className="bg-primary hover:bg-primary/90">
            Generate Report
          </Button>
        </div>

        {/* Welcome Section */}
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome back!</h2>
          <p className="text-slate-600">
            Here's your compliance overview for December 2025
          </p>
        </div>

        {/* Status Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Current Month Status */}
          <Card>
            <CardHeader>
              <CardDescription className="text-xs font-medium text-slate-600 uppercase">
                Current Month Status
              </CardDescription>
              <CardTitle className="text-2xl flex items-center gap-2">
                December 2025
                <Calendar className="h-6 w-6 text-amber-500" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">Report Status</span>
                  <span className="text-xs font-semibold px-2 py-1 bg-amber-100 text-amber-700 rounded">
                    Pending
                  </span>
                </div>
                <p className="text-sm text-amber-600 flex items-center gap-1">
                  <span className="h-2 w-2 bg-amber-500 rounded-full"></span>
                  Due in 6 days
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Inventory Summary */}
          <Card>
            <CardHeader>
              <CardDescription className="text-xs font-medium text-slate-600 uppercase">
                Inventory Summary
              </CardDescription>
              <CardTitle className="text-2xl flex items-center gap-2">
                0 units
                <Package className="h-6 w-6 text-blue-500" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Opening Stock</span>
                <span className="font-medium">0</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Sold</span>
                <span className="font-medium">0</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Closing Stock</span>
                <span className="font-medium">0</span>
              </div>
              <Button variant="link" className="w-full justify-center p-0 h-auto mt-4">
                View Details
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>

          {/* Last Submitted */}
          <Card>
            <CardHeader>
              <CardDescription className="text-xs font-medium text-slate-600 uppercase">
                Last Submitted
              </CardDescription>
              <CardTitle className="text-2xl flex items-center gap-2">
                N/A
                <CheckCircle className="h-6 w-6 text-green-500" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-slate-600">
                No report submitted for last month.
              </p>
              <Button variant="outline" className="w-full" disabled>
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Verified Suppliers */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Verified Suppliers</CardTitle>
                <CardDescription>Licensed NH wholesalers</CardDescription>
              </div>
              <Button variant="link">
                Manage
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600">
              No suppliers added yet. Go to Settings to add them.
            </p>
          </CardContent>
        </Card>

        {/* Sales Overview Chart */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Sales Overview</CardTitle>
                <CardDescription>December 2025 - Product-wise sales</CardDescription>
              </div>
              <div className="p-2 bg-slate-100 rounded-lg">
                <TrendingUp className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Simple Bar Chart */}
              <div className="flex items-end justify-between gap-4 h-64">
                {salesData.map((item) => (
                  <div key={item.category} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex items-end justify-center h-full">
                      <div
                        className="w-full bg-primary rounded-t-lg transition-all hover:opacity-80"
                        style={{
                          height: `${(item.value / maxValue) * 100}%`,
                        }}
                        title={`${item.category}: ${item.value}`}
                      ></div>
                    </div>
                    <span className="text-xs text-slate-600 text-center">
                      {item.category}
                    </span>
                  </div>
                ))}
              </div>

              {/* Y-axis labels */}
              <div className="flex justify-between text-xs text-slate-400 border-t pt-2">
                <span>0</span>
                <span>250</span>
                <span>500</span>
                <span>750</span>
                <span>1000</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="text-lg">Record New Sale</CardTitle>
              <CardDescription>Add today's sales data</CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="text-lg">Update Inventory</CardTitle>
              <CardDescription>Track purchases and stock</CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="text-lg">View Compliance History</CardTitle>
              <CardDescription>Check all submissions</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

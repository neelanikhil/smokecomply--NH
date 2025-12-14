"use client";

import DashboardLayout from "@/components/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle, AlertTriangle, FileText, Download, FileSpreadsheet } from "lucide-react";

export default function NHLCReportPage() {
  return (
    <DashboardLayout>
      <div className="p-8 space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">NHLC Monthly Report</h2>
          <p className="text-slate-600">Generate and submit your compliance report</p>
        </div>

        {/* Month Selector */}
        <div className="max-w-md">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Select Reporting Month
          </label>
          <Select defaultValue="december-2025">
            <SelectTrigger className="bg-slate-50">
              <SelectValue placeholder="Select month" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="december-2025">December 2025</SelectItem>
              <SelectItem value="november-2025">November 2025</SelectItem>
              <SelectItem value="october-2025">October 2025</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Validation Checks */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Validation Checks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-slate-600">All purchases recorded</span>
              </div>
              
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-slate-600">Sales data complete</span>
              </div>
              
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-slate-600">Inventory balanced</span>
              </div>
              
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-500 flex-shrink-0" />
                <span className="text-amber-600 font-medium">Wholesaler invoices attached</span>
              </div>
              
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-slate-600">Totals verified</span>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-green-600 font-semibold">Totals balanced</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Report Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Report Summary - December 2025</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Purchases */}
              <div>
                <h4 className="font-semibold text-slate-900 mb-3">Purchases</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-600">Cigarettes</p>
                    <p className="text-lg font-semibold">450 units</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Cigars</p>
                    <p className="text-lg font-semibold">280 units</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Vapes</p>
                    <p className="text-lg font-semibold">150 units</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Disposable Vapes</p>
                    <p className="text-lg font-semibold">320 units</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Nicotine Pouches</p>
                    <p className="text-lg font-semibold">200 units</p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-sm text-blue-700 font-medium">Total Purchases</p>
                    <p className="text-xl font-bold text-blue-900">1400 units</p>
                  </div>
                </div>
              </div>

              {/* Sales */}
              <div>
                <h4 className="font-semibold text-slate-900 mb-3">Sales</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-600">Cigarettes</p>
                    <p className="text-lg font-semibold">120 units</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Cigars</p>
                    <p className="text-lg font-semibold">85 units</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Vapes</p>
                    <p className="text-lg font-semibold">42 units</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Disposable Vapes</p>
                    <p className="text-lg font-semibold">156 units</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Nicotine Pouches</p>
                    <p className="text-lg font-semibold">67 units</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-sm text-green-700 font-medium">Total Sales</p>
                    <p className="text-xl font-bold text-green-900">470 units</p>
                  </div>
                </div>
              </div>

              {/* Closing Inventory */}
              <div>
                <h4 className="font-semibold text-slate-900 mb-3">Closing Inventory</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-600">Cigarettes</p>
                    <p className="text-lg font-semibold">330 units</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Cigars</p>
                    <p className="text-lg font-semibold">195 units</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Vapes</p>
                    <p className="text-lg font-semibold">108 units</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Disposable Vapes</p>
                    <p className="text-lg font-semibold">164 units</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Nicotine Pouches</p>
                    <p className="text-lg font-semibold">133 units</p>
                  </div>
                  <div className="bg-amber-50 p-3 rounded-lg">
                    <p className="text-sm text-amber-700 font-medium">Total Inventory</p>
                    <p className="text-xl font-bold text-amber-900">930 units</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Generate & Submit Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Generate & Submit</CardTitle>
            <CardDescription>
              Formatted according to NH Liquor Commission requirements
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                <FileText className="mr-2 h-5 w-5" />
                Generate NHLC Report
              </Button>
              <Button variant="outline" size="lg">
                <Download className="mr-2 h-5 w-5" />
                Download PDF
              </Button>
              <Button variant="outline" size="lg">
                <FileSpreadsheet className="mr-2 h-5 w-5" />
                Export CSV
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Important Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">Important:</span> Monthly reports must be submitted by the 15th of each month. Late submissions may result in penalties.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}

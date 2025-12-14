"use client";

import DashboardLayout from "@/components/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { CheckCircle, FileText, Download, Eye, Filter } from "lucide-react";
import { useState } from "react";

export default function AuditExportPage() {
  const [dateRange, setDateRange] = useState("last-3-months");
  const [exportFormat, setExportFormat] = useState("csv");

  const exportHistory = [
    {
      title: "Full Compliance Report",
      period: "Jan - Nov 2025",
      date: "Dec 5, 2025",
      size: "2.4 MB",
      format: "PDF",
    },
    {
      title: "Monthly NHLC Report",
      period: "November 2025",
      date: "Nov 15, 2025",
      size: "485 KB",
      format: "PDF",
    },
    {
      title: "Inventory Audit",
      period: "Q3 2025",
      date: "Oct 28, 2025",
      size: "1.1 MB",
      format: "Excel",
    },
    {
      title: "Sales Summary",
      period: "September 2025",
      date: "Oct 12, 2025",
      size: "156 KB",
      format: "CSV",
    },
  ];

  const reportIncludes = [
    "Complete inventory records",
    "Sales transaction history",
    "Supplier verification",
    "NHLC compliance timeline",
    "Monthly report submissions",
  ];

  return (
    <DashboardLayout>
      <div className="p-8 space-y-6">
        {/* Generate New Export Card */}
        <Card>
          <CardHeader>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-slate-100 rounded-lg">
                <FileText className="h-6 w-6 text-slate-700" />
              </div>
              <div>
                <CardTitle className="text-2xl mb-1">Generate New Export</CardTitle>
                <CardDescription>Create audit-ready compliance documentation</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Date Range */}
              <div className="space-y-4">
                <Label className="text-base font-semibold flex items-center gap-2">
                  <span className="text-slate-700">📅</span> Date Range
                </Label>
                <div className="space-y-3">
                  <label
                    className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                      dateRange === "current-month"
                        ? "border-slate-300 bg-slate-50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="dateRange"
                      value="current-month"
                      checked={dateRange === "current-month"}
                      onChange={(e) => setDateRange(e.target.value)}
                      className="h-4 w-4"
                    />
                    <span className="font-medium">Current Month</span>
                  </label>

                  <label
                    className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                      dateRange === "last-3-months"
                        ? "border-primary bg-blue-50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="dateRange"
                      value="last-3-months"
                      checked={dateRange === "last-3-months"}
                      onChange={(e) => setDateRange(e.target.value)}
                      className="h-4 w-4"
                    />
                    <span className="font-medium">Last 3 Months</span>
                  </label>

                  <label
                    className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                      dateRange === "last-6-months"
                        ? "border-slate-300 bg-slate-50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="dateRange"
                      value="last-6-months"
                      checked={dateRange === "last-6-months"}
                      onChange={(e) => setDateRange(e.target.value)}
                      className="h-4 w-4"
                    />
                    <span className="font-medium">Last 6 Months</span>
                  </label>

                  <label
                    className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                      dateRange === "last-12-months"
                        ? "border-slate-300 bg-slate-50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="dateRange"
                      value="last-12-months"
                      checked={dateRange === "last-12-months"}
                      onChange={(e) => setDateRange(e.target.value)}
                      className="h-4 w-4"
                    />
                    <span className="font-medium">Last 12 Months</span>
                  </label>

                  <label
                    className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                      dateRange === "year-to-date"
                        ? "border-slate-300 bg-slate-50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="dateRange"
                      value="year-to-date"
                      checked={dateRange === "year-to-date"}
                      onChange={(e) => setDateRange(e.target.value)}
                      className="h-4 w-4"
                    />
                    <span className="font-medium">Year to Date</span>
                  </label>

                  <label className="flex items-center gap-3 p-4 border-2 border-slate-200 rounded-lg opacity-50 cursor-not-allowed">
                    <input type="radio" name="dateRange" disabled className="h-4 w-4" />
                    <span className="font-medium">Custom Range (coming soon)</span>
                  </label>
                </div>
              </div>

              {/* Export Format */}
              <div className="space-y-4">
                <Label className="text-base font-semibold flex items-center gap-2">
                  <span className="text-slate-700">📄</span> Export Format
                </Label>
                <div className="space-y-3">
                  <label
                    className={`flex items-start gap-3 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                      exportFormat === "csv"
                        ? "border-primary bg-blue-50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="exportFormat"
                      value="csv"
                      checked={exportFormat === "csv"}
                      onChange={(e) => setExportFormat(e.target.value)}
                      className="h-4 w-4 mt-1"
                    />
                    <div>
                      <div className="font-medium">CSV File</div>
                      <div className="text-sm text-slate-600">Universal compatibility</div>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-4 border-2 border-slate-200 rounded-lg opacity-50 cursor-not-allowed">
                    <input type="radio" name="exportFormat" disabled className="h-4 w-4 mt-1" />
                    <div>
                      <div className="font-medium">PDF Document (coming soon)</div>
                      <div className="text-sm text-slate-500">Best for official submissions</div>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-4 border-2 border-slate-200 rounded-lg opacity-50 cursor-not-allowed">
                    <input type="radio" name="exportFormat" disabled className="h-4 w-4 mt-1" />
                    <div>
                      <div className="font-medium">Excel Spreadsheet (coming soon)</div>
                      <div className="text-sm text-slate-500">Editable data format</div>
                    </div>
                  </label>
                </div>

                {/* Report Will Include */}
                <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <h4 className="font-semibold text-sm mb-3">Report will include:</h4>
                  <div className="space-y-2">
                    {reportIncludes.map((item) => (
                      <div key={item} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                        <span className="text-sm text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 space-y-4">
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="flex-1 min-w-[200px]">
                  <Download className="mr-2 h-5 w-5" />
                  Generate Export
                </Button>
                <Button variant="outline" size="lg">
                  <Eye className="mr-2 h-5 w-5" />
                  Preview
                </Button>
              </div>
              <p className="text-sm text-slate-600 text-center">
                Exports are formatted to meet NH Liquor Commission audit requirements
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Export History */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">Export History</CardTitle>
                <CardDescription>Previously generated reports (simulated)</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {exportHistory.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:border-slate-300 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-slate-100 rounded">
                    <FileText className="h-5 w-5 text-slate-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{item.title}</h4>
                    <p className="text-sm text-slate-600">
                      {item.period} • {item.date} • {item.size}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded">
                    {item.format}
                  </span>
                  <Button variant="ghost" size="icon">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Backup Notice */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-green-900 mb-1">
                All exports are automatically backed up
              </h3>
              <p className="text-sm text-green-700">
                Your compliance documentation is securely stored and accessible for 7 years, as required by NH regulations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

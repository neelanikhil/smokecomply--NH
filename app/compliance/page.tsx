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
import { CheckCircle, Clock, Download, Filter } from "lucide-react";

export default function CompliancePage() {
  const timelineItems = [
    {
      month: "December 2025",
      status: "pending",
      due: "Dec 15, 2025",
      badge: "Due Soon",
      badgeColor: "bg-amber-100 text-amber-700",
    },
    {
      month: "November 2025",
      status: "submitted",
      submitted: "Nov 12, 2025",
      badge: "Submitted",
      badgeColor: "bg-green-100 text-green-700",
    },
    {
      month: "October 2025",
      status: "submitted",
      submitted: "Oct 10, 2025",
      badge: "Submitted",
      badgeColor: "bg-green-100 text-green-700",
    },
    {
      month: "September 2025",
      status: "submitted",
      submitted: "Sep 13, 2025",
      badge: "Submitted",
      badgeColor: "bg-green-100 text-green-700",
    },
    {
      month: "August 2025",
      status: "submitted",
      submitted: "Aug 11, 2025",
      badge: "Submitted",
      badgeColor: "bg-green-100 text-green-700",
    },
    {
      month: "July 2025",
      status: "submitted",
      submitted: "Jul 14, 2025",
      badge: "Submitted",
      badgeColor: "bg-green-100 text-green-700",
    },
  ];

  return (
    <DashboardLayout>
      <div className="p-8 space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Compliance Timeline</h2>
          <p className="text-slate-600">Track your submission history and compliance status</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription className="text-xs font-medium text-slate-600">
                  Compliance Rate
                </CardDescription>
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <CardTitle className="text-4xl font-bold">83%</CardTitle>
              <p className="text-sm text-slate-600">5 of 6 reports submitted</p>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription className="text-xs font-medium text-slate-600">
                  Current Status
                </CardDescription>
                <Clock className="h-5 w-5 text-amber-500" />
              </div>
              <CardTitle className="text-2xl font-bold">Due Soon</CardTitle>
              <p className="text-sm text-slate-600">December report pending</p>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription className="text-xs font-medium text-slate-600">
                  Next Deadline
                </CardDescription>
                <Clock className="h-5 w-5 text-slate-500" />
              </div>
              <CardTitle className="text-2xl font-bold">December 15, 2025</CardTitle>
              <p className="text-sm text-slate-600">6 days remaining</p>
            </CardHeader>
          </Card>
        </div>

        {/* Timeline Card */}
        <Card>
          <CardContent className="p-6">
            {/* Filter and Export */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Filter className="h-5 w-5 text-slate-400" />
                <span className="text-sm font-medium text-slate-700">Filter by year:</span>
                <Select defaultValue="2025">
                  <SelectTrigger className="w-32 bg-slate-50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2025">2025</SelectItem>
                    <SelectItem value="2024">2024</SelectItem>
                    <SelectItem value="2023">2023</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export Report
              </Button>
            </div>

            {/* Timeline */}
            <div className="space-y-0">
              {timelineItems.map((item, index) => (
                <div key={item.month} className="relative flex gap-6">
                  {/* Timeline Line and Icon */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex items-center justify-center w-10 h-10 rounded-full ${
                        item.status === "pending"
                          ? "bg-amber-100"
                          : "bg-green-100"
                      }`}
                    >
                      {item.status === "pending" ? (
                        <Clock className="h-5 w-5 text-amber-600" />
                      ) : (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      )}
                    </div>
                    {index < timelineItems.length - 1 && (
                      <div className="w-0.5 h-full bg-slate-200 flex-1 min-h-[80px]" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-8">
                    <div
                      className={`rounded-lg p-6 ${
                        item.status === "pending"
                          ? "bg-amber-50 border border-amber-100"
                          : "bg-green-50 border border-green-100"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-slate-900">
                            {item.month}
                          </h3>
                          {item.status === "pending" ? (
                            <p className="text-sm text-amber-700 mt-1">
                              Due: {item.due}
                            </p>
                          ) : (
                            <p className="text-sm text-slate-600 mt-1">
                              Submitted on {item.submitted}
                            </p>
                          )}
                        </div>
                        <span
                          className={`px-3 py-1 rounded-md text-xs font-semibold ${item.badgeColor}`}
                        >
                          {item.badge}
                        </span>
                      </div>

                      {item.status === "pending" ? (
                        <Button className="bg-primary hover:bg-primary/90">
                          Complete Report
                        </Button>
                      ) : (
                        <Button variant="link" className="px-0 text-primary">
                          <Download className="mr-2 h-4 w-4" />
                          Download Report
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Success Banner */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-green-900 mb-1">
                You're compliant for this month
              </h3>
              <p className="text-sm text-green-700">
                Keep up the great work! All past reports have been submitted on time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

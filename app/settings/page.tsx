"use client";

import DashboardLayout from "@/components/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Store, Shield, Bell, FileText, LogOut } from "lucide-react";
import { useState } from "react";

export default function SettingsPage() {
  const [emailReminders, setEmailReminders] = useState(true);
  const [dailyReminders, setDailyReminders] = useState(true);
  const [complianceAlerts, setComplianceAlerts] = useState(true);
  const [weeklySummary, setWeeklySummary] = useState(false);

  return (
    <DashboardLayout>
      <div className="p-8 space-y-6">
        {/* Store Profile */}
        <Card>
          <CardHeader>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Store className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-2xl mb-1">Store Profile</CardTitle>
                <CardDescription>Update your business information</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="store-name">Store Name</Label>
                  <Input
                    id="store-name"
                    type="text"
                    defaultValue="Binsky Premimum Cigars"
                    className="bg-slate-50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="owner-name">Owner Name</Label>
                  <Input
                    id="owner-name"
                    type="text"
                    defaultValue="nik"
                    className="bg-slate-50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="store-address">Store Address</Label>
                <Input
                  id="store-address"
                  type="text"
                  defaultValue="214 main st, Burlington"
                  className="bg-slate-50"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue="nikhilneela1299@gmail.com"
                    className="bg-slate-50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    defaultValue="(603) 555-0123"
                    className="bg-slate-50"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button>
                  <Store className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* License Information */}
        <Card>
          <CardHeader>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <CardTitle className="text-2xl mb-1">License Information</CardTitle>
                <CardDescription>Your NH tobacco license details</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="license-number">NH Tobacco License #</Label>
                  <Input
                    id="license-number"
                    type="text"
                    defaultValue="NH-123456"
                    className="bg-slate-50"
                    disabled
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="license-status">License Status</Label>
                  <div className="h-12 flex items-center">
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded">
                      Active
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="issue-date">Issue Date</Label>
                  <Input
                    id="issue-date"
                    type="text"
                    defaultValue="January 1, 2025"
                    className="bg-slate-50"
                    disabled
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expiration-date">Expiration Date</Label>
                  <Input
                    id="expiration-date"
                    type="text"
                    defaultValue="December 31, 2025"
                    className="bg-slate-50"
                    disabled
                  />
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mt-4">
                <p className="text-sm text-slate-600">
                  License information is verified with the NH Liquor Commission. Contact support if you need to update these details.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reminder Preferences */}
        <Card>
          <CardHeader>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-amber-100 rounded-lg">
                <Bell className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <CardTitle className="text-2xl mb-1">Reminder Preferences</CardTitle>
                <CardDescription>Manage your notification settings</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 p-4 border border-slate-200 rounded-lg">
                <Checkbox
                  id="email-reminders"
                  checked={emailReminders}
                  onCheckedChange={(checked) => setEmailReminders(checked as boolean)}
                />
                <div className="flex-1">
                  <label
                    htmlFor="email-reminders"
                    className="text-sm font-medium leading-none cursor-pointer"
                  >
                    Email reminders for upcoming reports
                  </label>
                  <p className="text-sm text-slate-600 mt-1">
                    Receive notifications 7 days before deadline
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 border border-slate-200 rounded-lg">
                <Checkbox
                  id="daily-reminders"
                  checked={dailyReminders}
                  onCheckedChange={(checked) => setDailyReminders(checked as boolean)}
                />
                <div className="flex-1">
                  <label
                    htmlFor="daily-reminders"
                    className="text-sm font-medium leading-none cursor-pointer"
                  >
                    Daily inventory reminders
                  </label>
                  <p className="text-sm text-slate-600 mt-1">
                    Get reminded to update daily sales at 8 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 border border-slate-200 rounded-lg">
                <Checkbox
                  id="compliance-alerts"
                  checked={complianceAlerts}
                  onCheckedChange={(checked) => setComplianceAlerts(checked as boolean)}
                />
                <div className="flex-1">
                  <label
                    htmlFor="compliance-alerts"
                    className="text-sm font-medium leading-none cursor-pointer"
                  >
                    Compliance alerts
                  </label>
                  <p className="text-sm text-slate-600 mt-1">
                    Important updates from NH Liquor Commission
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 border border-slate-200 rounded-lg">
                <Checkbox
                  id="weekly-summary"
                  checked={weeklySummary}
                  onCheckedChange={(checked) => setWeeklySummary(checked as boolean)}
                />
                <div className="flex-1">
                  <label
                    htmlFor="weekly-summary"
                    className="text-sm font-medium leading-none cursor-pointer"
                  >
                    Weekly summary reports
                  </label>
                  <p className="text-sm text-slate-600 mt-1">
                    Get a weekly overview of your sales and inventory
                  </p>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button>
                  <Bell className="mr-2 h-4 w-4" />
                  Save Preferences
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Export History */}
        <Card>
          <CardHeader>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <CardTitle className="text-2xl mb-1">Data Export History</CardTitle>
                <CardDescription>Recent report downloads and exports</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600">No submitted reports found.</p>
          </CardContent>
        </Card>

        {/* Logout */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Logout</CardTitle>
            <CardDescription>End your current session and sign out of your account.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="destructive" className="bg-red-500 hover:bg-red-600">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

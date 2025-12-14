"use client";

import DashboardLayout from "@/components/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ShoppingCart, Upload, Plus, Minus, Calendar } from "lucide-react";
import { useState } from "react";

export default function SalesEntryPage() {
  const [quantity, setQuantity] = useState(1);

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () => setQuantity((prev) => Math.max(1, prev - 1));

  return (
    <DashboardLayout>
      <div className="p-8 space-y-6">
        {/* Quick Sale Entry */}
        <Card>
          <CardHeader>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-slate-100 rounded-lg">
                <ShoppingCart className="h-6 w-6 text-slate-700" />
              </div>
              <div>
                <CardTitle className="text-2xl mb-1">Quick Sale Entry</CardTitle>
                <CardDescription>Manually record a new sales transaction.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              {/* Date */}
              <div className="md:col-span-3 space-y-2">
                <Label htmlFor="sale-date" className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Date
                </Label>
                <Input
                  id="sale-date"
                  type="date"
                  defaultValue="2025-12-14"
                  className="bg-slate-50"
                />
              </div>

              {/* Product */}
              <div className="md:col-span-4 space-y-2">
                <Label htmlFor="product">Product</Label>
                <Select>
                  <SelectTrigger id="product" className="bg-slate-50">
                    <SelectValue placeholder="Select a product" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="marlboro">Marlboro Red</SelectItem>
                    <SelectItem value="camel">Camel Blue</SelectItem>
                    <SelectItem value="newport">Newport</SelectItem>
                    <SelectItem value="vape1">JUUL Mint</SelectItem>
                    <SelectItem value="vape2">Vuse Alto</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Quantity */}
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={decrementQuantity}
                    className="h-10 w-10 bg-slate-50"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Input
                    id="quantity"
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="text-center bg-slate-50"
                    min="1"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={incrementQuantity}
                    className="h-10 w-10 bg-slate-50"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Add Button */}
              <div className="md:col-span-3">
                <Button className="w-full bg-green-500 hover:bg-green-600 h-10">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Sale
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Import Sales from CSV */}
        <Card>
          <CardHeader>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-slate-100 rounded-lg">
                <Upload className="h-6 w-6 text-slate-700" />
              </div>
              <div>
                <CardTitle className="text-2xl mb-1">Import Sales from CSV</CardTitle>
                <CardDescription>Upload your monthly sales report from your POS system.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              {/* Month */}
              <div className="md:col-span-4 space-y-2">
                <Label htmlFor="import-month">Month</Label>
                <Input
                  id="import-month"
                  type="month"
                  defaultValue="2025-12"
                  className="bg-slate-50"
                />
              </div>

              {/* CSV File */}
              <div className="md:col-span-5 space-y-2">
                <Label htmlFor="csv-file">CSV File</Label>
                <div className="relative">
                  <Input
                    id="csv-file"
                    type="file"
                    accept=".csv"
                    className="bg-slate-50 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200"
                  />
                </div>
              </div>

              {/* Import Button */}
              <div className="md:col-span-3">
                <Button className="w-full bg-blue-400 hover:bg-blue-500 h-10">
                  <Upload className="mr-2 h-4 w-4" />
                  Import Sales
                </Button>
              </div>
            </div>

            <p className="text-sm text-slate-600">
              Your CSV should have at least three columns: 'Product', 'Quantity', and 'Date'.
            </p>
          </CardContent>
        </Card>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription className="text-xs font-medium text-slate-600">
                Today's Sales
              </CardDescription>
              <CardTitle className="text-3xl font-bold">0 units</CardTitle>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription className="text-xs font-medium text-slate-600">
                This Week
              </CardDescription>
              <CardTitle className="text-3xl font-bold">0 units</CardTitle>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription className="text-xs font-medium text-slate-600">
                This Month
              </CardDescription>
              <CardTitle className="text-3xl font-bold">0 units</CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Recent Sales Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Sales</CardTitle>
            <CardDescription>Last 10 transactions</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Table Header */}
            <div className="grid grid-cols-5 gap-4 pb-4 border-b border-slate-200 text-sm font-medium text-slate-600">
              <div>Date</div>
              <div>Product</div>
              <div>Category</div>
              <div>Quantity</div>
              <div>Actions</div>
            </div>

            {/* Empty State */}
            <div className="py-12 text-center text-slate-500">
              <p className="text-sm">No sales recorded yet.</p>
              <p className="text-xs mt-2">Start adding sales using the quick entry form above.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

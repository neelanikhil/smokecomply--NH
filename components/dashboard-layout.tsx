"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Logo from "@/components/logo";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  FileText,
  CheckCircle,
  Download,
  CreditCard,
  Settings,
  LogOut,
  Bell,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Inventory", href: "/inventory", icon: Package },
  { name: "Sales Entry", href: "/sales", icon: ShoppingCart },
  { name: "NHLC Report", href: "/reports", icon: FileText },
  { name: "Compliance", href: "/compliance", icon: CheckCircle },
  { name: "Audit Export", href: "/audit", icon: Download },
];

const bottomNavigation = [
  { name: "Billing", href: "/billing", icon: CreditCard },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1a2847] text-white flex flex-col">
        {/* Logo & Brand */}
        <div className="p-6 flex items-center gap-3">
          <Logo className="w-10 h-10" />
          <span className="text-xl font-bold">SmokeComply</span>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 px-3 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[#2d3e5f] text-white"
                    : "text-slate-300 hover:bg-[#243552] hover:text-white"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}

          <div className="pt-8 space-y-1">
            {bottomNavigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-[#2d3e5f] text-white"
                      : "text-slate-300 hover:bg-[#243552] hover:text-white"
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  {item.name}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t border-slate-700">
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-2 w-2 bg-green-400 rounded-full"></div>
              <span className="text-xs font-semibold text-green-400">Pro Plan</span>
            </div>
            <p className="text-sm text-slate-300">Manchester Smoke Shop</p>
            <p className="text-xs text-slate-400">NH-12345-2025</p>
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start text-slate-300 hover:text-white hover:bg-[#243552]"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
              <Bell className="h-5 w-5 text-slate-600" />
            </button>
            <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
              <User className="h-5 w-5 text-slate-600" />
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

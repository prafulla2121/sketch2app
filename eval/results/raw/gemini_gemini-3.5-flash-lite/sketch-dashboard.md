```tsx{path=src/types/index.ts}
export type ViewState = 'Home' | 'Orders' | 'Users' | 'Settings';

export interface OrderItem {
  id: string;
  orderNumber: string;
  customer: string;
  amount: string;
  status: 'Completed' | 'Pending' | 'Processing';
  date: string;
}

export interface UserItem {
  id: string;
  name: string;
  email: string;
  role: string;
  joined: string;
}
```

```tsx{path=src/components/Sidebar.tsx}
import { Home, ShoppingCart, Users, Settings, BarChart3, ShieldCheck } from "lucide-react";
import { ViewState } from "@/types";
import { cn } from "@/lib/utils";

interface SidebarProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const navItems = [
    { name: 'Home' as ViewState, icon: Home },
    { name: 'Orders' as ViewState, icon: ShoppingCart },
    { name: 'Users' as ViewState, icon: Users },
    { name: 'Settings' as ViewState, icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col border-r border-slate-800 shrink-0 select-none">
      {/* Brand */}
      <div className="h-16 flex items-center px-6 gap-3 border-b border-slate-800">
        <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30 text-white font-bold text-lg">
          A
        </div>
        <div>
          <span className="font-bold text-lg tracking-tight text-white">Acme</span>
          <span className="block text-[10px] text-slate-400 font-medium uppercase tracking-wider">Enterprise Admin</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="p-4 flex-1 space-y-1.5">
        <div className="px-3 py-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
          Overview
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.name;
          return (
            <button
              key={item.name}
              onClick={() => onViewChange(item.name)}
              className={cn(
                "w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 text-left",
                isActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/20 font-semibold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              )}
            >
              <Icon className={cn("h-4 w-4", isActive ? "text-white" : "text-slate-400")} />
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Footer user profile */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/40">
        <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-800/50 border border-slate-800">
          <div className="h-8 w-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-xs border border-blue-500/30">
            JD
          </div>
          <div className="overflow-hidden flex-1">
            <p className="text-xs font-semibold text-slate-200 truncate">Jane Doe</p>
            <p className="text-[11px] text-slate-400 truncate">admin@acme.inc</p>
          </div>
          <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
        </div>
      </div>
    </aside>
  );
}
```

```tsx{path=src/components/Header.tsx}
import { Bell, Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ViewState } from "@/types";

interface HeaderProps {
  currentView: ViewState;
  onNewOrder: () => void;
}

export function Header({ currentView, onNewOrder }: HeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold text-[#1f2937] capitalize tracking-tight">
          {currentView} Dashboard
        </h1>
        <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-medium border border-blue-200">
          Live System
        </span>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input 
            placeholder="Search orders, users..." 
            className="pl-9 bg-gray-50/50 border-gray-200 text-sm focus-visible:ring-blue-500"
          />
        </div>

        <button className="relative h-9 w-9 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white"></span>
        </button>

        <Button onClick={onNewOrder} className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm gap-2 shadow-sm shadow-blue-500/20">
          <Plus className="h-4 w-4" /> New Order
        </Button>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/DashboardHome.tsx}
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, ShoppingBag, Users, TrendingUp, ArrowUpRight, MoreHorizontal } from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { OrderItem } from "@/types";

const signupData = [
  { day: 'Mon', signups: 140 },
  { day: 'Tue', signups: 230 },
  { day: 'Wed', signups: 190 },
  { day: 'Thu', signups: 320 },
  { day: 'Fri', signups: 280 },
  { day: 'Sat', signups: 410 },
  { day: 'Sun', signups: 380 },
];

interface DashboardHomeProps {
  orders: OrderItem[];
}

export function DashboardHome({ orders }: DashboardHomeProps) {
  const topOrders = orders.slice(0, 3);

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Row 1: Top Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Revenue Card */}
        <Card className="bg-[#f9fafb] border-[#e5e7eb] shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
              Revenue
            </CardTitle>
            <div className="h-9 w-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
              <DollarSign className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <div className="text-3xl font-extrabold text-[#1f2937] tracking-tight">$12k</div>
              <div className="flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                <ArrowUpRight className="h-3 w-3 mr-0.5" /> +12.4%
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Compared to last month</p>
          </CardContent>
        </Card>

        {/* Orders Card */}
        <Card className="bg-[#f9fafb] border-[#e5e7eb] shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
              Orders
            </CardTitle>
            <div className="h-9 w-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
              <ShoppingBag className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <div className="text-3xl font-extrabold text-[#1f2937] tracking-tight">320</div>
              <div className="flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                <ArrowUpRight className="h-3 w-3 mr-0.5" /> +8.1%
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Active orders this cycle</p>
          </CardContent>
        </Card>

        {/* Users Card */}
        <Card className="bg-[#f9fafb] border-[#e5e7eb] shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
              Users
            </CardTitle>
            <div className="h-9 w-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
              <Users className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <div className="text-3xl font-extrabold text-[#1f2937] tracking-tight">1.2k</div>
              <div className="flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                <ArrowUpRight className="h-3 w-3 mr-0.5" /> +18.2%
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Total registered accounts</p>
          </CardContent>
        </Card>
      </div>

      {/* Row 2: Chart Card */}
      <Card className="bg-[#f9fafb] border-[#e5e7eb] shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-gray-100">
          <div>
            <CardTitle className="text-base font-bold text-[#1f2937] capitalize flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-blue-600" />
              signups this week
            </CardTitle>
            <p className="text-xs text-gray-500 mt-0.5">Daily user acquisition trends over the past 7 days</p>
          </div>
          <button className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-200/50">
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={signupData} margin={{ top: 5, right: 20, bottom: 5, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis 
                  dataKey="day" 
                  stroke="#6b7280" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={{ stroke: '#e5e7eb' }} 
                />
                <YAxis 
                  stroke="#6b7280" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={{ stroke: '#e5e7eb' }} 
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1f2937', 
                    border: 'none', 
                    borderRadius: '8px', 
                    color: '#fff',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' 
                  }}
                  itemStyle={{ color: '#fff', fontSize: '12px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="signups" 
                  stroke="#3b82f6" 
                  strokeWidth={3} 
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4, stroke: '#ffffff' }}
                  activeDot={{ r: 6, fill: '#3b82f6', stroke: '#ffffff', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Row 3: Data Table Card */}
      <Card className="bg-[#f9fafb] border-[#e5e7eb] shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-gray-100">
          <div>
            <CardTitle className="text-base font-bold text-[#1f2937]">Recent Orders</CardTitle>
            <p className="text-xs text-gray-500 mt-0.5">Latest transactions processed through the platform</p>
          </div>
          <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
            Realtime feed
          </span>
        </CardHeader>
        <CardContent className="p-0">
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#e5e7eb] text-xs font-semibold text-gray-500 uppercase bg-gray-100/60">
                  <th className="py-3 px-6">order</th>
                  <th className="py-3 px-6">customer</th>
                  <th className="py-3 px-6">amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e7eb]">
                {topOrders.map((item) => (
                  <tr key={item.id} className="hover:bg-blue-50/30 transition-colors text-sm text-[#1f2937]">
                    <td className="py-4 px-6 font-semibold text-blue-600">
                      {item.orderNumber}
                    </td>
                    <td className="py-4 px-6 font-medium">
                      {/* Squiggly/stylish placeholder look matching spec or actual data */}
                      <span className="inline-block">{item.customer}</span>
                    </td>
                    <td className="py-4 px-6 font-bold text-[#1f2937]">
                      {item.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
```

```tsx{path=src/components/OrdersView.tsx}
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Plus, Filter, Download } from "lucide-react";
import { OrderItem } from "@/types";

interface OrdersViewProps {
  orders: OrderItem[];
  onNewOrder: () => void;
}

export function OrdersView({ orders, onNewOrder }: OrdersViewProps) {
  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1f2937] tracking-tight">Order Management</h2>
          <p className="text-sm text-gray-500 mt-1">Review, track, and manage all customer purchases.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2 border-gray-200 bg-white text-gray-700 hover:bg-gray-50 text-sm">
            <Filter className="h-4 w-4" /> Filter
          </Button>
          <Button variant="outline" className="gap-2 border-gray-200 bg-white text-gray-700 hover:bg-gray-50 text-sm">
            <Download className="h-4 w-4" /> Export
          </Button>
          <Button onClick={onNewOrder} className="bg-blue-600 hover:bg-blue-700 text-white gap-2 text-sm">
            <Plus className="h-4 w-4" /> Add Order
          </Button>
        </div>
      </div>

      <Card className="bg-[#f9fafb] border-[#e5e7eb] shadow-sm">
        <CardHeader className="border-b border-gray-100 pb-4">
          <CardTitle className="text-base font-bold text-[#1f2937] flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-blue-600" />
            All Orders ({orders.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#e5e7eb] text-xs font-semibold text-gray-500 uppercase bg-gray-100/60">
                  <th className="py-3 px-6">order</th>
                  <th className="py-3 px-6">customer</th>
                  <th className="py-3 px-6">amount</th>
                  <th className="py-3 px-6">status</th>
                  <th className="py-3 px-6">date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e7eb]">
                {orders.map((item) => (
                  <tr key={item.id} className="hover:bg-blue-50/30 transition-colors text-sm text-[#1f2937]">
                    <td className="py-4 px-6 font-semibold text-blue-600">
                      {item.orderNumber}
                    </td>
                    <td className="py-4 px-6 font-medium">
                      {item.customer}
                    </td>
                    <td className="py-4 px-6 font-bold text-[#1f2937]">
                      {item.amount}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        item.status === 'Completed' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : item.status === 'Pending'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-gray-500 text-xs">
                      {item.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
```

```tsx{path=src/components/UsersView.tsx}
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, UserPlus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { UserItem } from "@/types";

interface UsersViewProps {
  users: UserItem[];
}

export function UsersView({ users }: UsersViewProps) {
  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1f2937] tracking-tight">User Management</h2>
          <p className="text-sm text-gray-500 mt-1">Manage platform members, permissions, and roles.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2 text-sm">
          <UserPlus className="h-4 w-4" /> Invite User
        </Button>
      </div>

      <Card className="bg-[#f9fafb] border-[#e5e7eb] shadow-sm">
        <CardHeader className="border-b border-gray-100 flex flex-row items-center justify-between pb-4">
          <CardTitle className="text-base font-bold text-[#1f2937] flex items-center gap-2">
            <Users className="h-4 w-4 text-blue-600" />
            Registered Users ({users.length})
          </CardTitle>
          <div className="relative w-48">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
            <Input placeholder="Filter users..." className="pl-8 h-8 text-xs bg-white border-gray-200" />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#e5e7eb] text-xs font-semibold text-gray-500 uppercase bg-gray-100/60">
                  <th className="py-3 px-6">Name</th>
                  <th className="py-3 px-6">Email</th>
                  <th className="py-3 px-6">Role</th>
                  <th className="py-3 px-6">Joined Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e7eb]">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-blue-50/30 transition-colors text-sm text-[#1f2937]">
                    <td className="py-4 px-6 font-semibold flex items-center gap-3">
                      <div className="h-7 w-7 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center">
                        {user.name.charAt(0)}
                      </div>
                      {user.name}
                    </td>
                    <td className="py-4 px-6 text-gray-600 text-xs">
                      {user.email}
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-700 border border-gray-200">
                        {user.role}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-gray-500 text-xs">
                      {user.joined}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
```

```tsx{path=src/components/SettingsView.tsx}
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings, Shield, Bell, Key } from "lucide-react";
import { toast } from "sonner";

export function SettingsView() {
  return (
    <div className="p-8 space-y-6 max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-[#1f2937] tracking-tight">System Settings</h2>
        <p className="text-sm text-gray-500 mt-1">Configure your workspace preferences and security configurations.</p>
      </div>

      <Card className="bg-[#f9fafb] border-[#e5e7eb] shadow-sm">
        <CardHeader className="border-b border-gray-100 pb-4">
          <CardTitle className="text-base font-bold text-[#1f2937] flex items-center gap-2">
            <Settings className="h-4 w-4 text-blue-600" />
            General Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="orgName" className="text-xs font-semibold uppercase text-gray-600">Organization Name</Label>
              <Input id="orgName" defaultValue="Acme Enterprise" className="bg-white border-gray-200" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="orgEmail" className="text-xs font-semibold uppercase text-gray-600">Support Email</Label>
              <Input id="orgEmail" defaultValue="support@acme.inc" className="bg-white border-gray-200" />
            </div>
          </div>
        </CardContent>
        <CardFooter className="border-t border-gray-100 bg-gray-50/50 px-6 py-3 flex justify-end">
          <Button onClick={() => toast.success("Settings saved successfully!")} className="bg-blue-600 hover:bg-blue-700 text-white text-sm">
            Save Changes
          </Button>
        </CardFooter>
      </Card>

      <Card className="bg-[#f9fafb] border-[#e5e7eb] shadow-sm">
        <CardHeader className="border-b border-gray-100 pb-4">
          <CardTitle className="text-base font-bold text-[#1f2937] flex items-center gap-2">
            <Shield className="h-4 w-4 text-blue-600" />
            Security & Authentication
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className="flex items-center justify-between p-4 rounded-xl bg-white border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <Key className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#1f2937]">Two-Factor Authentication (2FA)</p>
                <p className="text-xs text-gray-500">Require all users to use 2FA to access the workspace.</p>
              </div>
            </div>
            <Button variant="outline" className="border-gray-200 text-xs font-semibold">Enable</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
```

```tsx{path=src/components/NewOrderModal.tsx}
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { OrderItem } from "@/types";

interface NewOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddOrder: (order: OrderItem) => void;
}

export function NewOrderModal({ isOpen, onClose, onAddOrder }: NewOrderModalProps) {
  const [customer, setCustomer] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState<'Completed' | 'Pending' | 'Processing'>('Processing');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer || !amount) return;

    const newOrder: OrderItem = {
      id: Math.random().toString(36).substring(2, 9),
      orderNumber: `#ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      customer,
      amount: amount.startsWith('$') ? amount : `$${amount}`,
      status,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    onAddOrder(newOrder);
    setCustomer('');
    setAmount('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white border border-gray-200 shadow-xl">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-[#1f2937]">Create New Order</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="customer" className="text-xs font-semibold text-gray-700 uppercase">Customer Name</Label>
            <Input 
              id="customer"
              placeholder="e.g. Acme Corp / Sarah Jenkins"
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              required
              className="bg-gray-50/50 border-gray-200"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="amount" className="text-xs font-semibold text-gray-700 uppercase">Order Amount</Label>
            <Input 
              id="amount"
              placeholder="e.g. $450.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              className="bg-gray-50/50 border-gray-200"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="status" className="text-xs font-semibold text-gray-700 uppercase">Status</Label>
            <Select value={status} onValueChange={(val: any) => setStatus(val)}>
              <SelectTrigger className="bg-gray-50/50 border-gray-200">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent className="bg-white border-gray-200">
                <SelectItem value="Completed">Completed</SelectItem>
                <SelectItem value="Processing">Processing</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter className="pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="border-gray-200">
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-medium">
              Create Order
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
```

```tsx{path=src/App.tsx}
import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { DashboardHome } from "@/components/DashboardHome";
import { OrdersView } from "@/components/OrdersView";
import { UsersView } from "@/components/UsersView";
import { SettingsView } from "@/components/SettingsView";
import { NewOrderModal } from "@/components/NewOrderModal";
import { ViewState, OrderItem, UserItem } from "@/types";
import { Toaster, toast } from "sonner";

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('Home');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [orders, setOrders] = useState<OrderItem[]>([
    { id: '1', orderNumber: '#ORD-3921', customer: 'Acme Logistics ~ ~ ~', amount: '$1,200', status: 'Completed', date: 'May 12, 2025' },
    { id: '2', orderNumber: '#ORD-3922', customer: 'Globex Industries ~ ~', amount: '$850', status: 'Processing', date: 'May 13, 2025' },
    { id: '3', orderNumber: '#ORD-3923', customer: 'Stark Enterprises ~ ~ ~ ~', amount: '$3,400', status: 'Completed', date: 'May 14, 2025' },
    { id: '4', orderNumber: '#ORD-3924', customer: 'Wayne Tech ~ ~ ~', amount: '$620', status: 'Pending', date: 'May 14, 2025' },
  ]);

  const [users] = useState<UserItem[]>([
    { id: '1', name: 'Sarah Connor', email: 'sarah@cyberdyne.io', role: 'Admin', joined: 'Jan 15, 2025' },
    { id: '2', name: 'John Doe', email: 'john.doe@acme.inc', role: 'Editor', joined: 'Feb 02, 2025' },
    { id: '3', name: 'Alice Smith', email: 'alice@smith.co', role: 'Viewer', joined: 'Mar 10, 2025' },
    { id: '4', name: 'Bob Johnson', email: 'bobj@enterprise.net', role: 'Editor', joined: 'Apr 22, 2025' },
  ]);

  const handleAddOrder = (newOrder: OrderItem) => {
    setOrders([newOrder, ...orders]);
    toast.success(`Order ${newOrder.orderNumber} successfully created!`);
  };

  return (
    <div className="flex h-screen bg-white text-[#1f2937] font-sans antialiased overflow-hidden">
      {/* 1. Sidebar (Left) */}
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />

      {/* Main Content Area (Right) */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-white">
        <Header currentView={currentView} onNewOrder={() => setIsModalOpen(true)} />

        <main className="flex-1 overflow-y-auto bg-white">
          {currentView === 'Home' && <DashboardHome orders={orders} />}
          {currentView === 'Orders' && <OrdersView orders={orders} onNewOrder={() => setIsModalOpen(true)} />}
          {currentView === 'Users' && <UsersView users={users} />}
          {currentView === 'Settings' && <SettingsView />}
        </main>
      </div>

      <NewOrderModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAddOrder={handleAddOrder} 
      />

      <Toaster position="bottom-right" richColors />
    </div>
  );
}
```
```tsx{path=src/types.ts}
export interface KpiMetric {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  description: string;
  iconName: string;
}

export interface SignupDataPoint {
  day: string;
  signups: number;
  activeUsers: number;
}

export interface Order {
  id: string;
  customer: string;
  email: string;
  product: string;
  amount: string;
  status: "Completed" | "Processing" | "Cancelled" | "Refunded";
  date: string;
}
```

```tsx{path=src/mockData.ts}
import { KpiMetric, SignupDataPoint, Order } from "./types";

export const initialKpiMetrics: KpiMetric[] = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1%",
    trend: "up",
    description: "Compared to last month",
    iconName: "DollarSign",
  },
  {
    title: "Active Subscriptions",
    value: "2,350",
    change: "+12.3%",
    trend: "up",
    description: "Active paying members",
    iconName: "Users",
  },
  {
    title: "Conversion Rate",
    value: "3.24%",
    change: "-0.4%",
    trend: "down",
    description: "Visitor to signup ratio",
    iconName: "TrendingUp",
  },
  {
    title: "Pending Orders",
    value: "142",
    change: "+4.5%",
    trend: "up",
    description: "Requires fulfillment",
    iconName: "ShoppingBag",
  },
];

export const initialSignupData: SignupDataPoint[] = [
  { day: "Mon", signups: 120, activeUsers: 840 },
  { day: "Tue", signups: 180, activeUsers: 910 },
  { day: "Wed", signups: 150, activeUsers: 880 },
  { day: "Thu", signups: 220, activeUsers: 1020 },
  { day: "Fri", signups: 290, activeUsers: 1190 },
  { day: "Sat", signups: 340, activeUsers: 1350 },
  { day: "Sun", signups: 310, activeUsers: 1300 },
];

export const initialOrders: Order[] = [
  {
    id: "ORD-9821",
    customer: "Olivia Rhye",
    email: "olivia@untitledui.com",
    product: "Enterprise Plan (Annual)",
    amount: "$1,299.00",
    status: "Completed",
    date: "Today, 14:20",
  },
  {
    id: "ORD-9820",
    customer: "Phoenix Baker",
    email: "phoenix@untitledui.com",
    product: "Pro Tier Upgrade",
    amount: "$199.00",
    status: "Processing",
    date: "Today, 12:05",
  },
  {
    id: "ORD-9819",
    customer: "Lana Steiner",
    email: "lana@untitledui.com",
    product: "Starter Pack",
    amount: "$49.00",
    status: "Completed",
    date: "Yesterday, 18:45",
  },
  {
    id: "ORD-9818",
    customer: "Alec Whittington",
    email: "alec@design.co",
    product: "Enterprise Plan (Monthly)",
    amount: "$129.00",
    status: "Refunded",
    date: "Yesterday, 11:30",
  },
  {
    id: "ORD-9817",
    customer: "Demi Wilkinson",
    email: "demi@untitledui.com",
    product: "Add-on Security Suite",
    amount: "$299.00",
    status: "Completed",
    date: "Oct 24, 2024",
  },
  {
    id: "ORD-9816",
    customer: "Candice Wu",
    email: "candice@startup.io",
    product: "Pro Tier Upgrade",
    amount: "$199.00",
    status: "Cancelled",
    date: "Oct 23, 2024",
  },
];
```

```tsx{path=src/components/Header.tsx}
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Bell, Search, ShieldCheck, Sparkles, RefreshCw } from "lucide-react";
import { Input } from "@/components/ui/input";

interface HeaderProps {
  onRefresh: () => void;
  isRefreshing: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onRefresh, isRefreshing }) => {
  return (
    <header className="bg-white border-b border-emerald-100 sticky top-0 z-30 px-6 py-4 flex items-center justify-between shadow-xs">
      <div className="flex items-center gap-6 flex-1">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-200">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-lg text-slate-900 tracking-tight">NovaCorp</span>
              <span className="bg-emerald-50 text-emerald-700 text-xs px-2 py-0.5 rounded-full font-semibold border border-emerald-200">
                Admin
              </span>
            </div>
            <p className="text-xs text-slate-500">Workspace Management</p>
          </div>
        </div>

        <div className="hidden md:flex items-center relative max-w-md w-full ml-4">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5" />
          <Input 
            placeholder="Search orders, customers, or metrics..." 
            className="pl-10 bg-slate-50 border-slate-200 focus-visible:ring-emerald-500 rounded-xl h-10 text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={onRefresh}
          className="gap-2 text-slate-600 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl transition-all"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin text-emerald-600" : ""}`} />
          <span className="hidden sm:inline">Sync Data</span>
        </Button>

        <Button 
          variant="ghost" 
          size="icon" 
          className="relative text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-600 rounded-full ring-2 ring-white"></span>
        </Button>

        <div className="h-6 w-px bg-slate-200 mx-1 hidden sm:block"></div>

        <div className="flex items-center gap-3 pl-1">
          <Avatar className="h-10 w-10 ring-2 ring-emerald-500/20">
            <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" alt="Admin" />
            <AvatarFallback className="bg-emerald-100 text-emerald-800 font-semibold">AN</AvatarFallback>
          </Avatar>
          <div className="hidden lg:block text-left">
            <p className="text-sm font-semibold text-slate-800 leading-none">Amanda Nova</p>
            <p className="text-xs text-slate-500 mt-1">Super Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
};
```

```tsx{path=src/components/KpiGrid.tsx}
import React from "react";
import { KpiMetric } from "../types";
import { Card, CardContent } from "@/components/ui/card";
import { DollarSign, Users, TrendingUp, ShoppingBag, ArrowUpRight, ArrowDownRight } from "lucide-react";

interface KpiGridProps {
  metrics: KpiMetric[];
}

export const KpiGrid: React.FC<KpiGridProps> = ({ metrics }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case "DollarSign": return <DollarSign className="w-5 h-5 text-emerald-600" />;
      case "Users": return <Users className="w-5 h-5 text-teal-600" />;
      case "TrendingUp": return <TrendingUp className="w-5 h-5 text-cyan-600" />;
      case "ShoppingBag": return <ShoppingBag className="w-5 h-5 text-amber-600" />;
      default: return <DollarSign className="w-5 h-5 text-emerald-600" />;
    }
  };

  const getBgColor = (name: string) => {
    switch (name) {
      case "DollarSign": return "bg-emerald-50 border-emerald-100";
      case "Users": return "bg-teal-50 border-teal-100";
      case "TrendingUp": return "bg-cyan-50 border-cyan-100";
      case "ShoppingBag": return "bg-amber-50 border-amber-100";
      default: return "bg-emerald-50 border-emerald-100";
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {metrics.map((metric, index) => {
        const isUp = metric.trend === "up";
        return (
          <Card key={index} className="border-slate-100 shadow-xs hover:shadow-md transition-all duration-200 rounded-2xl bg-white overflow-hidden group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-slate-500">{metric.title}</span>
                <div className={`p-3 rounded-xl border ${getBgColor(metric.iconName)} group-hover:scale-110 transition-transform`}>
                  {getIcon(metric.iconName)}
                </div>
              </div>

              <div className="flex items-baseline justify-between">
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{metric.value}</h3>
                <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg ${
                  isUp 
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200" 
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }`}>
                  {isUp ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                  <span>{metric.change}</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 mt-2 font-medium">{metric.description}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};
```

```tsx{path=src/components/SignupsChart.tsx}
import React, { useState } from "react";
import { SignupDataPoint } from "../types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Button } from "@/components/ui/button";
import { Users, TrendingUp } from "lucide-react";

interface SignupsChartProps {
  data: SignupDataPoint[];
}

export const SignupsChart: React.FC<SignupsChartProps> = ({ data }) => {
  const [activeTab, setActiveTab] = useState<"signups" | "activeUsers">("signups");

  return (
    <Card className="border-slate-100 shadow-xs rounded-2xl bg-white overflow-hidden">
      <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-2 border-b border-slate-50 p-6">
        <div>
          <CardTitle className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            Performance & Growth Overview
          </CardTitle>
          <CardDescription className="text-slate-500 text-xs mt-1">
            Weekly tracking of new user signups and daily active members
          </CardDescription>
        </div>
        
        <div className="flex items-center bg-slate-100 p-1 rounded-xl">
          <Button
            variant={activeTab === "signups" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("signups")}
            className={`rounded-lg text-xs font-semibold h-8 px-3 transition-all ${
              activeTab === "signups" 
                ? "bg-emerald-600 text-white shadow-sm" 
                : "text-slate-600 hover:text-slate-900 hover:bg-transparent"
            }`}
          >
            New Signups
          </Button>
          <Button
            variant={activeTab === "activeUsers" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("activeUsers")}
            className={`rounded-lg text-xs font-semibold h-8 px-3 transition-all ${
              activeTab === "activeUsers" 
                ? "bg-emerald-600 text-white shadow-sm" 
                : "text-slate-600 hover:text-slate-900 hover:bg-transparent"
            }`}
          >
            Active Users
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-6 pt-6">
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis 
                dataKey="day" 
                stroke="#94a3b8" 
                fontSize={12} 
                tickLine={false} 
                axisLine={{ stroke: '#e2e8f0' }} 
              />
              <YAxis 
                stroke="#94a3b8" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#0f172a', 
                  borderRadius: '12px', 
                  border: 'none', 
                  color: '#fff',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                }}
                itemStyle={{ color: '#34d399', fontWeight: 600 }}
                labelStyle={{ color: '#94a3b8', marginBottom: '4px' }}
              />
              <Line 
                type="monotone" 
                dataKey={activeTab} 
                stroke="#059669" 
                strokeWidth={3}
                dot={{ fill: '#059669', strokeWidth: 2, r: 4, stroke: '#fff' }}
                activeDot={{ r: 7, fill: '#047857', stroke: '#fff', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
```

```tsx{path=src/components/OrdersTable.tsx}
import React, { useState } from "react";
import { Order } from "../types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ShoppingBag, Search, Filter, MoreHorizontal, CheckCircle2, Clock, XCircle, RotateCcw, Plus } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface OrdersTableProps {
  orders: Order[];
  onAddOrder: (newOrder: Order) => void;
}

export const OrdersTable: React.FC<OrdersTableProps> = ({ orders, onAddOrder }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = 
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.product.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "All" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: Order["status"]) => {
    switch (status) {
      case "Completed":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Completed
          </span>
        );
      case "Processing":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
            Processing
          </span>
        );
      case "Cancelled":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
            <XCircle className="w-3.5 h-3.5 text-slate-500" />
            Cancelled
          </span>
        );
      case "Refunded":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            <RotateCcw className="w-3.5 h-3.5 text-rose-600" />
            Refunded
          </span>
        );
    }
  };

  const handleSimulateNewOrder = () => {
    const names = ["Alex Rivera", "Samantha Reed", "Marcus Vance", "Elena Rostova", "David Kim"];
    const products = ["Pro Tier Upgrade", "Enterprise Plan", "Starter Pack", "Add-on Suite"];
    const amounts = ["$199.00", "$1,299.00", "$49.00", "$299.00"];
    const statuses: Order["status"][] = ["Completed", "Processing", "Completed"];

    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomProduct = products[Math.floor(Math.random() * products.length)];
    const randomAmount = amounts[Math.floor(Math.random() * amounts.length)];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    const randomId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: randomId,
      customer: randomName,
      email: `${randomName.toLowerCase().replace(" ", ".")}@example.com`,
      product: randomProduct,
      amount: randomAmount,
      status: randomStatus,
      date: "Just now",
    };

    onAddOrder(newOrder);
  };

  const getInitials = (name: string) => {
    return name.split(" ").map(n => n[0]).join("");
  };

  return (
    <Card className="border-slate-100 shadow-xs rounded-2xl bg-white overflow-hidden">
      <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-50 p-6">
        <div>
          <CardTitle className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-600" />
            Recent Customer Orders
          </CardTitle>
          <CardDescription className="text-slate-500 text-xs mt-1">
            Real-time feed of purchases, subscriptions, and fulfillment statuses
          </CardDescription>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <Button 
            onClick={handleSimulateNewOrder}
            size="sm"
            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl gap-2 font-semibold shadow-xs"
          >
            <Plus className="w-4 h-4" />
            Simulate Order
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        {/* Filters and Search Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search by customer, email, or order ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-50 border-slate-200 rounded-xl h-10 text-sm focus-visible:ring-emerald-500"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
            {["All", "Completed", "Processing", "Refunded", "Cancelled"].map((status) => (
              <Button
                key={status}
                variant={statusFilter === status ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter(status)}
                className={`rounded-xl text-xs font-semibold h-9 ${
                  statusFilter === status
                    ? "bg-slate-900 text-white border-slate-900 hover:bg-slate-800"
                    : "border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {status}
              </Button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="rounded-xl border border-slate-100 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                <th className="py-3.5 px-4">Order / Customer</th>
                <th className="py-3.5 px-4">Product / Plan</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    <p className="font-medium">No orders found matching your criteria</p>
                    <p className="text-xs text-slate-400 mt-1">Try adjusting your search or status filter</p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9 bg-emerald-100 text-emerald-800 font-bold text-xs ring-2 ring-slate-100">
                          <AvatarFallback>{getInitials(order.customer)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-slate-900 leading-none">{order.customer}</p>
                          <p className="text-xs text-slate-400 mt-1">{order.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-medium text-slate-800">{order.product}</span>
                      <span className="block text-xs text-slate-400 font-mono">{order.id}</span>
                    </td>
                    <td className="py-4 px-4 font-bold text-slate-900">
                      {order.amount}
                    </td>
                    <td className="py-4 px-4">
                      {getStatusBadge(order.status)}
                    </td>
                    <td className="py-4 px-4 text-xs text-slate-500 font-medium">
                      {order.date}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-xl border-slate-100 shadow-lg">
                          <DropdownMenuItem className="text-xs font-medium cursor-pointer">View Invoice</DropdownMenuItem>
                          <DropdownMenuItem className="text-xs font-medium cursor-pointer">Update Status</DropdownMenuItem>
                          <DropdownMenuItem className="text-xs font-medium text-rose-600 cursor-pointer">Cancel Order</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState } from "react";
import { Header } from "./components/Header";
import { KpiGrid } from "./components/KpiGrid";
import { SignupsChart } from "./components/SignupsChart";
import { OrdersTable } from "./components/OrdersTable";
import { initialKpiMetrics, initialSignupData, initialOrders } from "./mockData";
import { Order, KpiMetric } from "./types";
import { toast, Toaster } from "sonner";
import { ShieldAlert, Download, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function App() {
  const [metrics, setMetrics] = useState<KpiMetric[]>(initialKpiMetrics);
  const [signupData, setSignupData] = useState(initialSignupData);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success("Dashboard data synchronized successfully!", {
        description: "All metrics and recent orders are up to date.",
      });
    }, 800);
  };

  const handleAddOrder = (newOrder: Order) => {
    setOrders([newOrder, ...orders]);
    
    // Increment total revenue slightly to make the simulation immersive
    setMetrics(prev => prev.map(m => {
      if (m.title === "Total Revenue") {
        return { ...m, value: "$45,630.89", change: "+21.4%" };
      }
      if (m.title === "Pending Orders") {
        const currentCount = parseInt(m.value);
        return { ...m, value: (currentCount + 1).toString() };
      }
      return m;
    }));

    toast.success(`New order ${newOrder.id} received!`, {
      description: `${newOrder.customer} purchased ${newOrder.product} for ${newOrder.amount}`,
    });
  };

  const handleExportReport = () => {
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1000)),
      {
        loading: 'Generating executive summary PDF...',
        success: 'Report downloaded successfully!',
        error: 'Failed to generate report',
      }
    );
  };

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 font-sans antialiased pb-16">
      <Toaster position="top-right" richColors />
      
      {/* Header */}
      <Header onRefresh={handleRefresh} isRefreshing={isRefreshing} />

      {/* Main Dashboard Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Welcome Banner & Quick Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-teal-500/10 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="relative z-10 space-y-2">
            <div className="inline-flex items-center gap-2 bg-emerald-700/60 text-emerald-100 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-600/50 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              Enterprise Edition • Live Telemetry
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, Amanda 👋
            </h1>
            <p className="text-emerald-100/80 text-sm max-w-xl">
              Here is what's happening across your platform today. Signups are up by 20% compared to last week.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-3">
            <Button 
              onClick={handleExportReport}
              className="bg-white text-emerald-950 hover:bg-emerald-50 rounded-xl font-bold shadow-md transition-all gap-2"
            >
              <Download className="w-4 h-4 text-emerald-700" />
              Export Report
            </Button>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <section aria-label="Key Performance Indicators">
          <KpiGrid metrics={metrics} />
        </section>

        {/* Line Chart Section */}
        <section aria-label="Weekly Signups Chart">
          <SignupsChart data={signupData} />
        </section>

        {/* Recent Orders Table */}
        <section aria-label="Recent Orders">
          <OrdersTable orders={orders} onAddOrder={handleAddOrder} />
        </section>

      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-6 border-t border-slate-200 text-center text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© 2025 NovaCorp Enterprise Systems. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-slate-600 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-slate-600 transition-colors">Support Center</a>
        </div>
      </footer>
    </div>
  );
}
```
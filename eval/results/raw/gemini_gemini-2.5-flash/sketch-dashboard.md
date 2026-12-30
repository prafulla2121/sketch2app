```tsx{path=src/types.ts}
export type ViewState = 'Home' | 'Orders' | 'Users' | 'Settings';

export interface OrderItem {
  id: string;
  orderNumber: string;
  customer: string;
  amount: string;
  date: string;
  status: 'Completed' | 'Pending' | 'Cancelled';
}

export interface UserItem {
  id: string;
  name: string;
  email: string;
  role: string;
  joined: string;
}

export interface SignupDataPoint {
  day: string;
  signups: number;
}
```

```tsx{path=src/data/mockData.ts}
import { OrderItem, UserItem, SignupDataPoint } from '../types';

export const mockOrders: OrderItem[] = [
  { id: '1', orderNumber: '#ORD-9482', customer: 'Sarah Jenkins', amount: '$340.00', date: 'Today, 2:45 PM', status: 'Completed' },
  { id: '2', orderNumber: '#ORD-9481', customer: 'Alex Rivera', amount: '$125.50', date: 'Today, 1:12 PM', status: 'Completed' },
  { id: '3', orderNumber: '#ORD-9480', customer: 'Elena Rostova', amount: '$89.99', date: 'Yesterday, 6:30 PM', status: 'Pending' },
  { id: '4', orderNumber: '#ORD-9479', customer: 'Marcus Chen', amount: '$540.00', date: 'Yesterday, 11:15 AM', status: 'Completed' },
  { id: '5', orderNumber: '#ORD-9478', customer: 'Jessica Taylor', amount: '$210.00', date: 'May 12, 4:20 PM', status: 'Cancelled' },
];

export const mockUsers: UserItem[] = [
  { id: '1', name: 'Sarah Jenkins', email: 'sarah.j@example.com', role: 'Admin', joined: 'Jan 12, 2024' },
  { id: '2', name: 'Alex Rivera', email: 'alex.r@example.com', role: 'Editor', joined: 'Feb 03, 2024' },
  { id: '3', name: 'Elena Rostova', email: 'elena@example.com', role: 'User', joined: 'Mar 19, 2024' },
  { id: '4', name: 'Marcus Chen', email: 'm.chen@example.com', role: 'User', joined: 'Apr 05, 2024' },
  { id: '5', name: 'Jessica Taylor', email: 'jess.taylor@example.com', role: 'Viewer', joined: 'May 01, 2024' },
];

export const mockSignups: SignupDataPoint[] = [
  { day: 'Mon', signups: 120 },
  { day: 'Tue', signups: 190 },
  { day: 'Wed', signups: 160 },
  { day: 'Thu', signups: 280 },
  { day: 'Fri', signups: 340 },
  { day: 'Sat', signups: 410 },
  { day: 'Sun', signups: 480 },
];
```

```tsx{path=src/components/Sidebar.tsx}
import { Home, ShoppingBag, Users, Settings as SettingsIcon, ShieldCheck } from 'lucide-react';
import { ViewState } from '../types';
import { cn } from '@/lib/utils';

interface SidebarProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const navItems = [
    { name: 'Home', icon: Home },
    { name: 'Orders', icon: ShoppingBag },
    { name: 'Users', icon: Users },
    { name: 'Settings', icon: SettingsIcon },
  ];

  return (
    <aside className="w-64 border-r border-[#E2E8F0] bg-white flex flex-col h-screen sticky top-0">
      {/* Brand Header */}
      <div className="h-16 px-6 flex items-center gap-3 border-b border-[#E2E8F0]">
        <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold tracking-tight shadow-sm">
          A
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-[#1E293B] text-lg leading-tight">Acme</span>
          <span className="text-xs text-muted-foreground">Admin Dashboard</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="p-4 flex-1 space-y-1">
        <div className="px-3 pb-2 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
          Overview
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.name;
          return (
            <button
              key={item.name}
              onClick={() => onViewChange(item.name as ViewState)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-200",
                isActive
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-[#1E293B] hover:bg-[#F8FAFC] hover:text-slate-900"
              )}
            >
              <Icon className={cn("w-4 h-4", isActive ? "text-white" : "text-muted-foreground")} />
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Footer User Profile */}
      <div className="p-4 border-t border-[#E2E8F0]">
        <div className="bg-[#F8FAFC] rounded-xl p-3 border border-[#E2E8F0] flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-semibold text-sm">
            AD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-[#1E293B] truncate">Admin User</p>
            <p className="text-[11px] text-muted-foreground truncate">admin@acme.inc</p>
          </div>
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
        </div>
      </div>
    </aside>
  );
}
```

```tsx{path=src/components/MetricCards.tsx}
import { DollarSign, ShoppingCart, Users, ArrowUpRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function MetricCards() {
  const metrics = [
    {
      label: 'Revenue',
      value: '$12k',
      change: '+14.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    },
    {
      label: 'Orders',
      value: '320',
      change: '+8.1%',
      trend: 'up',
      icon: ShoppingCart,
      color: 'bg-blue-50 text-blue-600 border-blue-100',
    },
    {
      label: 'Users',
      value: '1.2k',
      change: '+24.5%',
      trend: 'up',
      icon: Users,
      color: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {metrics.map((m, index) => {
        const Icon = m.icon;
        return (
          <Card key={index} className="bg-[#F8FAFC] border-[#E2E8F0] shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">{m.label}</span>
                <div className={`p-2.5 rounded-xl border ${m.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <div className="text-3xl font-bold tracking-tight text-[#1E293B]">{m.value}</div>
                <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  {m.change}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
```

```tsx{path=src/components/SignupChart.tsx}
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { mockSignups } from '../data/mockData';

export function SignupChart() {
  return (
    <Card className="bg-[#F8FAFC] border-[#E2E8F0] shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg font-bold text-[#1E293B] lowercase tracking-tight">
            signups this week
          </CardTitle>
          <p className="text-xs text-muted-foreground mt-0.5">Daily user acquisition overview</p>
        </div>
        <div className="text-xs font-medium bg-white px-3 py-1 rounded-lg border border-[#E2E8F0] text-[#1E293B] shadow-xs">
          Last 7 Days
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockSignups} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis 
                dataKey="day" 
                stroke="#64748B" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
              />
              <YAxis 
                stroke="#64748B" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  borderColor: '#E2E8F0', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
                  color: '#1E293B',
                  fontWeight: 500,
                  fontSize: '13px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="signups" 
                stroke="#0F172A" 
                strokeWidth={3} 
                dot={{ fill: '#0F172A', strokeWidth: 2, r: 4, stroke: '#FFFFFF' }}
                activeDot={{ r: 6, fill: '#0F172A', stroke: '#FFFFFF', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/components/DataTableCard.tsx}
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { mockOrders } from '../data/mockData';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';

export function DataTableCard() {
  return (
    <Card className="bg-[#F8FAFC] border-[#E2E8F0] shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <div>
          <CardTitle className="text-lg font-bold text-[#1E293B] lowercase tracking-tight">
            recent transactions
          </CardTitle>
          <p className="text-xs text-muted-foreground mt-0.5">Latest customer orders and statuses</p>
        </div>
        <Button variant="outline" size="sm" className="bg-white border-[#E2E8F0] text-xs font-medium text-[#1E293B] hover:bg-slate-50">
          View All
        </Button>
      </CardHeader>
      <CardContent>
        <div className="rounded-xl border border-[#E2E8F0] bg-white overflow-hidden shadow-xs">
          <Table>
            <TableHeader className="bg-[#F8FAFC]">
              <TableRow className="border-b border-[#E2E8F0]">
                <TableHead className="font-semibold text-[#1E293B] uppercase text-xs tracking-wider">order</TableHead>
                <TableHead className="font-semibold text-[#1E293B] uppercase text-xs tracking-wider">customer</TableHead>
                <TableHead className="font-semibold text-[#1E293B] uppercase text-xs tracking-wider">amount</TableHead>
                <TableHead className="font-semibold text-[#1E293B] uppercase text-xs tracking-wider text-right">status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockOrders.slice(0, 3).map((item) => (
                <TableRow key={item.id} className="border-b border-[#E2E8F0] hover:bg-[#F8FAFC]/50 transition-colors">
                  <TableCell className="font-medium text-[#1E293B] flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                    {item.orderNumber}
                  </TableCell>
                  <TableCell className="text-[#1E293B] font-medium">{item.customer}</TableCell>
                  <TableCell className="text-[#1E293B] font-semibold">{item.amount}</TableCell>
                  <TableCell className="text-right">
                    <Badge 
                      variant="outline" 
                      className={`font-medium text-xs ${
                        item.status === 'Completed' 
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                          : item.status === 'Pending'
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/components/Views.tsx}
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { mockOrders, mockUsers } from '../data/mockData';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus, SlidersHorizontal } from 'lucide-react';

export function OrdersView() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1E293B]">Orders Management</h1>
          <p className="text-sm text-muted-foreground">Monitor and fulfill customer transactions.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-white border-[#E2E8F0] text-[#1E293B]">
            <SlidersHorizontal className="w-4 h-4 mr-2" /> Filter
          </Button>
          <Button className="bg-slate-900 text-white hover:bg-slate-800">
            <Plus className="w-4 h-4 mr-2" /> New Order
          </Button>
        </div>
      </div>

      <Card className="bg-[#F8FAFC] border-[#E2E8F0] shadow-sm">
        <CardHeader className="pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search orders by customer or ID..." className="pl-9 bg-white border-[#E2E8F0]" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-xl border border-[#E2E8F0] bg-white overflow-hidden shadow-xs">
            <Table>
              <TableHeader className="bg-[#F8FAFC]">
                <TableRow className="border-b border-[#E2E8F0]">
                  <TableHead className="font-semibold text-[#1E293B] uppercase text-xs">order</TableHead>
                  <TableHead className="font-semibold text-[#1E293B] uppercase text-xs">customer</TableHead>
                  <TableHead className="font-semibold text-[#1E293B] uppercase text-xs">amount</TableHead>
                  <TableHead className="font-semibold text-[#1E293B] uppercase text-xs">date</TableHead>
                  <TableHead className="font-semibold text-[#1E293B] uppercase text-xs text-right">status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockOrders.map((item) => (
                  <TableRow key={item.id} className="border-b border-[#E2E8F0] hover:bg-[#F8FAFC]/50">
                    <TableCell className="font-medium text-[#1E293B]">{item.orderNumber}</TableCell>
                    <TableCell className="text-[#1E293B] font-medium">{item.customer}</TableCell>
                    <TableCell className="text-[#1E293B] font-semibold">{item.amount}</TableCell>
                    <TableCell className="text-muted-foreground text-xs">{item.date}</TableCell>
                    <TableCell className="text-right">
                      <Badge 
                        variant="outline" 
                        className={`font-medium text-xs ${
                          item.status === 'Completed' 
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                            : item.status === 'Pending'
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                        }`}
                      >
                        {item.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function UsersView() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1E293B]">Users Directory</h1>
          <p className="text-sm text-muted-foreground">Manage workspace members and client accounts.</p>
        </div>
        <Button className="bg-slate-900 text-white hover:bg-slate-800">
          <Plus className="w-4 h-4 mr-2" /> Invite User
        </Button>
      </div>

      <Card className="bg-[#F8FAFC] border-[#E2E8F0] shadow-sm">
        <CardHeader className="pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search users by name or email..." className="pl-9 bg-white border-[#E2E8F0]" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-xl border border-[#E2E8F0] bg-white overflow-hidden shadow-xs">
            <Table>
              <TableHeader className="bg-[#F8FAFC]">
                <TableRow className="border-b border-[#E2E8F0]">
                  <TableHead className="font-semibold text-[#1E293B] uppercase text-xs">Name</TableHead>
                  <TableHead className="font-semibold text-[#1E293B] uppercase text-xs">Email</TableHead>
                  <TableHead className="font-semibold text-[#1E293B] uppercase text-xs">Role</TableHead>
                  <TableHead className="font-semibold text-[#1E293B] uppercase text-xs text-right">Joined</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockUsers.map((user) => (
                  <TableRow key={user.id} className="border-b border-[#E2E8F0] hover:bg-[#F8FAFC]/50">
                    <TableCell className="font-medium text-[#1E293B] flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-semibold text-xs">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      {user.name}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">{user.email}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-slate-50 text-[#1E293B] border-[#E2E8F0] font-medium text-xs">
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground text-xs">{user.joined}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function SettingsView() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#1E293B]">Workspace Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your business profile and preferences.</p>
      </div>

      <Card className="bg-[#F8FAFC] border-[#E2E8F0] shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-[#1E293B]">General Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#1E293B] uppercase tracking-wider">Business Name</label>
            <Input defaultValue="Acme Corporation" className="bg-white border-[#E2E8F0]" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#1E293B] uppercase tracking-wider">Support Email</label>
            <Input defaultValue="support@acme.inc" className="bg-white border-[#E2E8F0]" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#1E293B] uppercase tracking-wider">Currency</label>
            <Input defaultValue="USD ($)" className="bg-white border-[#E2E8F0]" disabled />
          </div>
          <div className="pt-2">
            <Button className="bg-slate-900 text-white hover:bg-slate-800">Save Changes</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { MetricCards } from './components/MetricCards';
import { SignupChart } from './components/SignupChart';
import { DataTableCard } from './components/DataTableCard';
import { OrdersView, UsersView, SettingsView } from './components/Views';
import { ViewState } from './types';
import { Bell, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('Home');

  return (
    <div className="min-h-screen bg-[#FFFFFF] flex font-sans text-[#1E293B]">
      {/* Left Column: Fixed Sidebar */}
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />

      {/* Right Column: Stacked Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar header */}
        <header className="h-16 px-8 border-b border-[#E2E8F0] bg-white flex items-center justify-between sticky top-0 z-10 shadow-xs">
          <div className="flex items-center gap-3 w-96">
            <div className="relative w-full">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search metrics, orders, or users..." 
                className="pl-9 bg-[#F8FAFC] border-[#E2E8F0] h-9 text-xs focus-visible:bg-white"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="w-9 h-9 rounded-full border-[#E2E8F0] bg-[#F8FAFC] hover:bg-slate-100 text-[#1E293B] relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full"></span>
            </Button>
            <div className="h-4 w-[1px] bg-[#E2E8F0]"></div>
            <div className="text-right hidden sm:block">
              <div className="text-xs font-semibold text-[#1E293B]">AcmeHQ Dashboard</div>
              <div className="text-[11px] text-emerald-600 font-medium flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Live monitoring
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Body */}
        <main className="flex-1 p-8 bg-white overflow-y-auto">
          <div className="max-w-6xl mx-auto space-y-8">
            {currentView === 'Home' && (
              <>
                {/* Section title */}
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight text-[#1E293B]">Dashboard Overview</h1>
                    <p className="text-sm text-muted-foreground mt-0.5">Here is what's happening with your business today.</p>
                  </div>
                  <div className="text-xs font-medium text-muted-foreground bg-[#F8FAFC] px-3 py-1.5 rounded-xl border border-[#E2E8F0]">
                    Updated just now
                  </div>
                </div>

                {/* Row 1: Top Metric Cards */}
                <MetricCards />

                {/* Row 2: Chart Card */}
                <SignupChart />

                {/* Row 3: Data Table Card */}
                <DataTableCard />
              </>
            )}

            {currentView === 'Orders' && <OrdersView />}
            {currentView === 'Users' && <UsersView />}
            {currentView === 'Settings' && <SettingsView />}
          </div>
        </main>
      </div>
    </div>
  );
}
```
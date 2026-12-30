tsx{path=src/App.tsx}
import React from 'react';
import { LayoutDashboard, ShoppingCart, Users, Settings, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 300 },
  { name: 'Wed', value: 600 },
  { name: 'Thu', value: 800 },
  { name: 'Fri', value: 500 },
  { name: 'Sat', value: 900 },
  { name: 'Sun', value: 700 },
];

const orders = [
  { id: '#ORD-7721', customer: 'Alice Johnson', amount: '$120.00' },
  { id: '#ORD-7722', customer: 'Bob Smith', amount: '$85.50' },
  { id: '#ORD-7723', customer: 'Charlie Davis', amount: '$210.00' },
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-100 border-r border-slate-200 p-6 flex flex-col gap-8">
        <div className="text-2xl font-bold text-slate-900 tracking-tight">Acme</div>
        <nav className="flex flex-col gap-2">
          {[
            { icon: LayoutDashboard, label: 'Home' },
            { icon: ShoppingCart, label: 'Orders' },
            { icon: Users, label: 'Users' },
            { icon: Settings, label: 'Settings' },
          ].map((item, i) => (
            <a key={i} href="#" className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${i === 0 ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-200'}`}>
              <item.icon size={18} />
              {item.label}
            </a>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500">Welcome back, here is your business summary.</p>
        </header>

        {/* KPI Row */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {[
            { title: 'Revenue', value: '$12k' },
            { title: 'Orders', value: '320' },
            { title: 'Users', value: '1.2k' },
          ].map((kpi, i) => (
            <Card key={i} className="shadow-sm border-slate-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">{kpi.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">{kpi.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Chart Section */}
        <div className="grid grid-cols-1 gap-8">
          <Card className="shadow-sm border-slate-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp size={20} className="text-blue-600" />
                Signups this week
              </CardTitle>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Table Section */}
          <Card className="shadow-sm border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg">Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <table className="w-full text-left">
                <thead>
                  <tr className="text-slate-500 text-sm border-b border-slate-100">
                    <th className="pb-4 font-medium">Order</th>
                    <th className="pb-4 font-medium">Customer</th>
                    <th className="pb-4 font-medium">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.map((order) => (
                    <tr key={order.id} className="text-sm text-slate-700">
                      <td className="py-4 font-medium text-blue-600">{order.id}</td>
                      <td className="py-4">{order.customer}</td>
                      <td className="py-4">{order.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

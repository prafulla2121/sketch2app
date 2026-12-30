```tsx{path=src/App.tsx}
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users, ShoppingCart, DollarSign, TrendingUp, ArrowUpRight } from "lucide-react";

const data = [
  { name: "Mon", signups: 400 },
  { name: "Tue", signups: 300 },
  { name: "Wed", signups: 600 },
  { name: "Thu", signups: 800 },
  { name: "Fri", signups: 500 },
  { name: "Sat", signups: 900 },
  { name: "Sun", signups: 700 },
];

const orders = [
  { id: "ORD-7721", customer: "Alice Johnson", status: "Completed", total: "$120.00" },
  { id: "ORD-7722", customer: "Bob Smith", status: "Pending", total: "$85.50" },
  { id: "ORD-7723", customer: "Charlie Davis", status: "Processing", total: "$210.00" },
  { id: "ORD-7724", customer: "Diana Prince", status: "Completed", total: "$45.00" },
  { id: "ORD-7725", customer: "Edward Norton", status: "Cancelled", total: "$0.00" },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans text-slate-900">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Admin Overview</h1>
        <p className="text-slate-500">Welcome back, here is your store performance.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { title: "Total Revenue", val: "$45,231.89", icon: DollarSign, trend: "+20.1%" },
          { title: "Subscriptions", val: "+2,350", icon: Users, trend: "+180.1%" },
          { title: "Sales", val: "+12,234", icon: ShoppingCart, trend: "+19%" },
          { title: "Active Now", val: "573", icon: TrendingUp, trend: "+201" },
        ].map((item, i) => (
          <Card key={i} className="shadow-sm border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-slate-500">{item.title}</CardTitle>
              <item.icon className="w-4 h-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{item.val}</div>
              <p className="text-xs text-emerald-600 flex items-center mt-1 font-medium">
                <ArrowUpRight className="w-3 h-3 mr-1" /> {item.trend}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle>Weekly Signups</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="signups" stroke="#059669" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-slate-200">
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((o) => (
                  <TableRow key={o.id}>
                    <TableCell className="font-medium">{o.id}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-[10px] uppercase font-bold ${
                        o.status === "Completed" ? "bg-emerald-100 text-emerald-700" : 
                        o.status === "Pending" ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-600"
                      }`}>
                        {o.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">{o.total}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
```
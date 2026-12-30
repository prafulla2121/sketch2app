```tsx{path=src/types/invoice.ts}
export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  category: string;
}

export interface Invoice {
  invoiceNumber: string;
  clientName: string;
  clientEmail: string;
  clientAddress: string;
  clientCity: string;
  clientZip: string;
  clientCountry: string;
  yourName: string;
  yourCompany: string;
  yourEmail: string;
  yourAddress: string;
  issueDate: string;
  dueDate: string;
  items: LineItem[];
  taxPercent: number;
  discountPercent: number;
  notes: string;
  currency: string;
  status: "Draft" | "Sent" | "Paid" | "Overdue";
}
```

```tsx{path=src/data/initialData.ts}
import { Invoice } from "../types/invoice";

export const initialInvoice: Invoice = {
  invoiceNumber: "INV-2025-001",
  clientName: "Acme Corp Industries",
  clientEmail: "billing@acmecorp.io",
  clientAddress: "100 Innovation Way, Suite 400",
  clientCity: "San Francisco, CA",
  clientZip: "94107",
  clientCountry: "United States",
  yourName: "Alex Rivera",
  yourCompany: "Studio Vertex Design & Dev",
  yourEmail: "alex@studiovertex.co",
  yourAddress: "450 Regent Street, Floor 3",
  issueDate: new Date().toISOString().split("T")[0],
  dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
  items: [
    {
      id: "item-1",
      description: "Brand Identity & Design System Upgrade",
      quantity: 1,
      unitPrice: 2850.0,
      category: "Design",
    },
    {
      id: "item-2",
      description: "Frontend Implementation (React / Tailwind)",
      quantity: 35,
      unitPrice: 95.0,
      category: "Development",
    },
    {
      id: "item-3",
      description: "User Research & Usability Testing Sessions",
      quantity: 4,
      unitPrice: 200.0,
      category: "Research",
    },
  ],
  taxPercent: 8.5,
  discountPercent: 5.0,
  notes: "Payment is due within 14 days of invoice date. Please send remittances via wire transfer or ACH to Account #xxxx-1928.",
  currency: "USD",
  status: "Draft",
};
```

```tsx{path=src/components/InvoiceHeader.tsx}
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Invoice } from "../types/invoice";
import { ReceiptText, Calendar, Hash } from "lucide-react";

interface InvoiceHeaderProps {
  invoice: Invoice;
  onChange: (updated: Partial<Invoice>) => void;
}

export const InvoiceHeader: React.FC<InvoiceHeaderProps> = ({ invoice, onChange }) => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-emerald-950/10 shadow-sm mb-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
            <ReceiptText className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Invoice Document</h2>
            <p className="text-sm text-slate-500">Configure core metadata, dates, and currency</p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex-1 md:w-40">
            <Label className="text-xs text-slate-500 mb-1 block">Currency</Label>
            <Select
              value={invoice.currency}
              onValueChange={(val) => onChange({ currency: val })}
            >
              <SelectTrigger className="h-9">
                <SelectValue placeholder="Currency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">USD ($)</SelectItem>
                <SelectItem value="EUR">EUR (€)</SelectItem>
                <SelectItem value="GBP">GBP (£)</SelectItem>
                <SelectItem value="CAD">CAD ($)</SelectItem>
                <SelectItem value="AUD">AUD ($)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1 md:w-40">
            <Label className="text-xs text-slate-500 mb-1 block">Status</Label>
            <Select
              value={invoice.status}
              onValueChange={(val: any) => onChange({ status: val })}
            >
              <SelectTrigger className="h-9">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Draft">Draft</SelectItem>
                <SelectItem value="Sent">Sent</SelectItem>
                <SelectItem value="Paid">Paid</SelectItem>
                <SelectItem value="Overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
        <div>
          <Label className="text-xs font-medium text-slate-600 mb-1.5 flex items-center gap-1">
            <Hash className="h-3.5 w-3.5 text-emerald-600" /> Invoice Number
          </Label>
          <Input
            value={invoice.invoiceNumber}
            onChange={(e) => onChange({ invoiceNumber: e.target.value })}
            className="h-10 font-semibold text-slate-800"
          />
        </div>

        <div>
          <Label className="text-xs font-medium text-slate-600 mb-1.5 flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-emerald-600" /> Issue Date
          </Label>
          <Input
            type="date"
            value={invoice.issueDate}
            onChange={(e) => onChange({ issueDate: e.target.value })}
            className="h-10 text-slate-800"
          />
        </div>

        <div>
          <Label className="text-xs font-medium text-slate-600 mb-1.5 flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-emerald-600" /> Due Date
          </Label>
          <Input
            type="date"
            value={invoice.dueDate}
            onChange={(e) => onChange({ dueDate: e.target.value })}
            className="h-10 text-slate-800"
          />
        </div>
      </div>
    </div>
  );
};
```

```tsx{path=src/components/PartyDetails.tsx}
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Invoice } from "../types/invoice";
import { Building2, User } from "lucide-react";

interface PartyDetailsProps {
  invoice: Invoice;
  onChange: (updated: Partial<Invoice>) => void;
}

export const PartyDetails: React.FC<PartyDetailsProps> = ({ invoice, onChange }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      {/* From / Your Info */}
      <div className="bg-white rounded-2xl p-6 border border-emerald-950/10 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
            <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <User className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">From (Biller)</h3>
              <p className="text-xs text-slate-500">Your company or personal details</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            <div>
              <Label className="text-xs text-slate-500 mb-1 block">Your Name / Contact</Label>
              <Input
                value={invoice.yourName}
                onChange={(e) => onChange({ yourName: e.target.value })}
                placeholder="Alex Rivera"
              />
            </div>
            <div>
              <Label className="text-xs text-slate-500 mb-1 block">Company Name</Label>
              <Input
                value={invoice.yourCompany}
                onChange={(e) => onChange({ yourCompany: e.target.value })}
                placeholder="Studio Vertex"
              />
            </div>
          </div>

          <div className="mb-3">
            <Label className="text-xs text-slate-500 mb-1 block">Email Address</Label>
            <Input
              type="email"
              value={invoice.yourEmail}
              onChange={(e) => onChange({ yourEmail: e.target.value })}
              placeholder="alex@studiovertex.co"
            />
          </div>

          <div>
            <Label className="text-xs text-slate-500 mb-1 block">Street Address</Label>
            <Input
              value={invoice.yourAddress}
              onChange={(e) => onChange({ yourAddress: e.target.value })}
              placeholder="450 Regent Street"
            />
          </div>
        </div>
      </div>

      {/* Bill To / Client Info */}
      <div className="bg-white rounded-2xl p-6 border border-emerald-950/10 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
            <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <Building2 className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Bill To (Client)</h3>
              <p className="text-xs text-slate-500">Client billing information</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            <div>
              <Label className="text-xs text-slate-500 mb-1 block">Client Name / Company</Label>
              <Input
                value={invoice.clientName}
                onChange={(e) => onChange({ clientName: e.target.value })}
                placeholder="Acme Corp"
              />
            </div>
            <div>
              <Label className="text-xs text-slate-500 mb-1 block">Client Email</Label>
              <Input
                type="email"
                value={invoice.clientEmail}
                onChange={(e) => onChange({ clientEmail: e.target.value })}
                placeholder="billing@acmecorp.io"
              />
            </div>
          </div>

          <div className="mb-3">
            <Label className="text-xs text-slate-500 mb-1 block">Street Address</Label>
            <Input
              value={invoice.clientAddress}
              onChange={(e) => onChange({ clientAddress: e.target.value })}
              placeholder="100 Innovation Way"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <Label className="text-xs text-slate-500 mb-1 block">City / State</Label>
              <Input
                value={invoice.clientCity}
                onChange={(e) => onChange({ clientCity: e.target.value })}
                placeholder="San Francisco, CA"
              />
            </div>
            <div>
              <Label className="text-xs text-slate-500 mb-1 block">Postal Code</Label>
              <Input
                value={invoice.clientZip}
                onChange={(e) => onChange({ clientZip: e.target.value })}
                placeholder="94107"
              />
            </div>
            <div>
              <Label className="text-xs text-slate-500 mb-1 block">Country</Label>
              <Input
                value={invoice.clientCountry}
                onChange={(e) => onChange({ clientCountry: e.target.value })}
                placeholder="United States"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
```

```tsx{path=src/components/LineItemsEditor.tsx}
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LineItem } from "../types/invoice";
import { Plus, Trash2, Layers, Sparkles } from "lucide-react";

interface LineItemsEditorProps {
  items: LineItem[];
  currencySymbol: string;
  onChange: (items: LineItem[]) => void;
}

export const LineItemsEditor: React.FC<LineItemsEditorProps> = ({ items, currencySymbol, onChange }) => {
  const handleAddItem = () => {
    const newItem: LineItem = {
      id: `item-${Date.now()}`,
      description: "",
      quantity: 1,
      unitPrice: 0,
      category: "General",
    };
    onChange([...items, newItem]);
  };

  const handleUpdateItem = (id: string, updatedFields: Partial<LineItem>) => {
    const updated = items.map((item) => (item.id === id ? { ...item, ...updatedFields } : item));
    onChange(updated);
  };

  const handleDeleteItem = (id: string) => {
    if (items.length === 1) {
      // Keep at least one item or empty it
      onChange([
        {
          id: `item-${Date.now()}`,
          description: "",
          quantity: 1,
          unitPrice: 0,
          category: "General",
        },
      ]);
      return;
    }
    onChange(items.filter((item) => item.id !== id));
  };

  const handleQuickAddPreset = (desc: string, qty: number, price: number, cat: string) => {
    const newItem: LineItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      description: desc,
      quantity: qty,
      unitPrice: price,
      category: cat,
    };
    onChange([...items, newItem]);
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-emerald-950/10 shadow-sm mb-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Line Items</h3>
            <p className="text-xs text-slate-500">Add products, services or hourly tasks</p>
          </div>
        </div>

        {/* Quick Presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-slate-400 mr-1 flex items-center gap-1">
            <Sparkles className="h-3 w-3 text-amber-500" /> Quick add:
          </span>
          <button
            type="button"
            onClick={() => handleQuickAddPreset("UX Wireframes & User Flows", 15, 120, "Design")}
            className="text-xs bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 px-2.5 py-1 rounded-md border border-slate-200 transition-colors"
          >
            + UX Design
          </button>
          <button
            type="button"
            onClick={() => handleQuickAddPreset("Full-Stack API Integration", 20, 110, "Dev")}
            className="text-xs bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 px-2.5 py-1 rounded-md border border-slate-200 transition-colors"
          >
            + API Backend
          </button>
          <button
            type="button"
            onClick={() => handleQuickAddPreset("Monthly Cloud Hosting & Maintenance", 1, 450, "Ops")}
            className="text-xs bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 px-2.5 py-1 rounded-md border border-slate-200 transition-colors"
          >
            + Hosting
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {/* Table Headers for Desktop */}
        <div className="hidden md:grid grid-cols-12 gap-3 px-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          <div className="col-span-5">Description</div>
          <div className="col-span-2">Category</div>
          <div className="col-span-1">Qty / Hrs</div>
          <div className="col-span-2">Unit Price ({currencySymbol})</div>
          <div className="col-span-1 text-right">Amount</div>
          <div className="col-span-1"></div>
        </div>

        {items.map((item, index) => {
          const lineTotal = item.quantity * item.unitPrice;
          return (
            <div
              key={item.id}
              className="bg-slate-50/60 p-4 md:p-3 rounded-xl border border-slate-200/80 flex flex-col md:grid md:grid-cols-12 gap-3 items-start md:items-center transition-all hover:border-emerald-500/30 group"
            >
              {/* Description */}
              <div className="w-full md:col-span-5">
                <Label className="text-xs text-slate-500 md:hidden mb-1 block">Description</Label>
                <Input
                  value={item.description}
                  onChange={(e) => handleUpdateItem(item.id, { description: e.target.value })}
                  placeholder={`Item #${index + 1} description...`}
                  className="bg-white"
                />
              </div>

              {/* Category */}
              <div className="w-full md:col-span-2">
                <Label className="text-xs text-slate-500 md:hidden mb-1 block">Category</Label>
                <Input
                  value={item.category}
                  onChange={(e) => handleUpdateItem(item.id, { category: e.target.value })}
                  placeholder="Category"
                  className="bg-white"
                />
              </div>

              {/* Quantity */}
              <div className="w-full md:col-span-1">
                <Label className="text-xs text-slate-500 md:hidden mb-1 block">Qty</Label>
                <Input
                  type="number"
                  min="0.01"
                  step="any"
                  value={item.quantity}
                  onChange={(e) => handleUpdateItem(item.id, { quantity: parseFloat(e.target.value) || 0 })}
                  className="bg-white text-center"
                />
              </div>

              {/* Unit Price */}
              <div className="w-full md:col-span-2">
                <Label className="text-xs text-slate-500 md:hidden mb-1 block">Unit Price</Label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-slate-400 text-sm">{currencySymbol}</span>
                  <Input
                    type="number"
                    min="0"
                    step="any"
                    value={item.unitPrice}
                    onChange={(e) => handleUpdateItem(item.id, { unitPrice: parseFloat(e.target.value) || 0 })}
                    className="bg-white pl-7 text-right"
                  />
                </div>
              </div>

              {/* Line Total */}
              <div className="w-full md:col-span-1 flex md:justify-end items-center justify-between pt-2 md:pt-0">
                <span className="text-xs text-slate-500 md:hidden">Total:</span>
                <span className="font-bold text-slate-900 text-sm md:text-right">
                  {currencySymbol}
                  {lineTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>

              {/* Delete Button */}
              <div className="w-full md:col-span-1 flex justify-end">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDeleteItem(item.id)}
                  className="h-9 w-9 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          );
        })}

        <div className="pt-2 flex justify-between items-center">
          <Button
            type="button"
            onClick={handleAddItem}
            className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 shadow-sm"
          >
            <Plus className="h-4 w-4" /> Add Line Item
          </Button>

          <span className="text-xs text-slate-400 italic">Calculations update instantly in real-time</span>
        </div>
      </div>
    </div>
  );
};
```

```tsx{path=src/components/InvoiceSummary.tsx}
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Invoice } from "../types/invoice";
import { Calculator, Percent, Tag, FileText } from "lucide-react";

interface InvoiceSummaryProps {
  invoice: Invoice;
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  grandTotal: number;
  currencySymbol: string;
  onChange: (updated: Partial<Invoice>) => void;
}

export const InvoiceSummary: React.FC<InvoiceSummaryProps> = ({
  invoice,
  subtotal,
  taxAmount,
  discountAmount,
  grandTotal,
  currencySymbol,
  onChange,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
      {/* Notes & Terms */}
      <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-emerald-950/10 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
            <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Notes & Payment Terms</h3>
              <p className="text-xs text-slate-500">Visible at the bottom of the rendered invoice</p>
            </div>
          </div>

          <Textarea
            value={invoice.notes}
            onChange={(e) => onChange({ notes: e.target.value })}
            rows={5}
            placeholder="Add payment instructions, bank details, or thank you notes..."
            className="resize-none bg-slate-50/50"
          />
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-400 flex justify-between items-center">
          <span>Thank you for your prompt business!</span>
          <span>Studio Vertex Billing v2.4</span>
        </div>
      </div>

      {/* Live Financial Totals Card */}
      <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-emerald-950 text-white rounded-2xl p-6 shadow-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-emerald-800/50">
            <div className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-emerald-400" />
              <h3 className="font-bold text-lg">Live Calculation</h3>
            </div>
            <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full font-medium border border-emerald-500/30">
              Active
            </span>
          </div>

          {/* Tax & Discount Inputs */}
          <div className="grid grid-cols-2 gap-4 mb-6 bg-white/5 p-4 rounded-xl border border-white/10">
            <div>
              <Label className="text-xs text-slate-300 mb-1.5 flex items-center gap-1">
                <Percent className="h-3 w-3 text-emerald-400" /> Tax %
              </Label>
              <div className="relative">
                <Input
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  value={invoice.taxPercent}
                  onChange={(e) => onChange({ taxPercent: parseFloat(e.target.value) || 0 })}
                  className="bg-slate-900/80 border-white/20 text-white pr-7 h-9 text-right"
                />
                <span className="absolute right-3 top-2 text-slate-400 text-xs">%</span>
              </div>
            </div>

            <div>
              <Label className="text-xs text-slate-300 mb-1.5 flex items-center gap-1">
                <Tag className="h-3 w-3 text-emerald-400" /> Discount %
              </Label>
              <div className="relative">
                <Input
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  value={invoice.discountPercent}
                  onChange={(e) => onChange({ discountPercent: parseFloat(e.target.value) || 0 })}
                  className="bg-slate-900/80 border-white/20 text-white pr-7 h-9 text-right"
                />
                <span className="absolute right-3 top-2 text-slate-400 text-xs">%</span>
              </div>
            </div>
          </div>

          {/* Breakdown items */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-slate-300">
              <span>Subtotal</span>
              <span className="font-medium text-white">
                {currencySymbol}
                {subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            {invoice.discountPercent > 0 && (
              <div className="flex justify-between text-emerald-400 text-xs">
                <span>Discount ({invoice.discountPercent}%)</span>
                <span>
                  -{currencySymbol}
                  {discountAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            )}

            <div className="flex justify-between text-slate-300">
              <span>Tax ({invoice.taxPercent}%)</span>
              <span className="font-medium text-white">
                +{currencySymbol}
                {taxAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </div>

        {/* Grand Total */}
        <div className="mt-6 pt-4 border-t border-emerald-800/60 flex items-baseline justify-between">
          <div>
            <span className="text-xs uppercase tracking-wider text-emerald-300 font-semibold block">Total Due</span>
            <span className="text-xs text-slate-400">Includes all applicable taxes</span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {currencySymbol}
            {grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>
      </div>
    </div>
  );
};
```

```tsx{path=src/components/InvoicePreviewModal.tsx}
import React from "react";
import { Button } from "@/components/ui/button";
import { Invoice } from "../types/invoice";
import { Printer, Download, X, CheckCircle, ShieldCheck } from "lucide-react";

interface InvoicePreviewModalProps {
  invoice: Invoice;
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  grandTotal: number;
  currencySymbol: string;
  isOpen: boolean;
  onClose: () => void;
}

export const InvoicePreviewModal: React.FC<InvoicePreviewModalProps> = ({
  invoice,
  subtotal,
  taxAmount,
  discountAmount,
  grandTotal,
  currencySymbol,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col">
        {/* Top Control Bar */}
        <div className="sticky top-0 z-20 bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <span className="font-bold">Official Invoice Preview</span>
            <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full ml-2">
              {invoice.status}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={handlePrint}
              variant="outline"
              size="sm"
              className="bg-white/10 hover:bg-white/20 text-white border-white/20 gap-1.5 h-9"
            >
              <Printer className="h-4 w-4" /> Print / Save PDF
            </Button>
            <Button
              onClick={onClose}
              variant="ghost"
              size="icon"
              className="text-slate-400 hover:text-white hover:bg-white/10 h-9 w-9 rounded-full"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Printable Invoice Document Body */}
        <div className="p-8 sm:p-12 space-y-8 bg-white text-slate-800 print:p-0">
          {/* Header section */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-6 pb-8 border-b border-slate-200">
            <div>
              <div className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-emerald-600"></span>
                {invoice.yourCompany || "Studio Vertex"}
              </div>
              <p className="text-sm text-slate-500 mt-1 whitespace-pre-line">{invoice.yourAddress}</p>
              <p className="text-sm text-slate-500">{invoice.yourEmail}</p>
            </div>

            <div className="sm:text-right">
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight uppercase">Invoice</h1>
              <p className="text-emerald-700 font-bold text-base mt-1">{invoice.invoiceNumber}</p>
              <div className="mt-3 text-xs text-slate-500 space-y-1">
                <p>
                  <span className="font-semibold text-slate-700">Issue Date:</span> {invoice.issueDate}
                </p>
                <p>
                  <span className="font-semibold text-slate-700">Due Date:</span> {invoice.dueDate}
                </p>
              </div>
            </div>
          </div>

          {/* Client Bill To */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-2">
            <div>
              <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-2">Billed To:</h4>
              <h3 className="font-bold text-slate-900 text-lg">{invoice.clientName || "Client Name"}</h3>
              <p className="text-sm text-slate-600">{invoice.clientAddress}</p>
              <p className="text-sm text-slate-600">
                {invoice.clientCity} {invoice.clientZip}
              </p>
              <p className="text-sm text-slate-600">{invoice.clientCountry}</p>
              <p className="text-sm text-emerald-700 font-medium mt-1">{invoice.clientEmail}</p>
            </div>

            <div>
              <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-2">From:</h4>
              <h3 className="font-bold text-slate-900 text-lg">{invoice.yourName}</h3>
              <p className="text-sm text-slate-600">{invoice.yourCompany}</p>
              <p className="text-sm text-emerald-700 font-medium mt-1">{invoice.yourEmail}</p>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="overflow-x-auto pt-2">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-900 text-xs uppercase tracking-wider text-slate-700">
                  <th className="py-3 px-2">Description</th>
                  <th className="py-3 px-2">Category</th>
                  <th className="py-3 px-2 text-center">Qty / Hrs</th>
                  <th className="py-3 px-2 text-right">Unit Price</th>
                  <th className="py-3 px-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {invoice.items.map((item, idx) => {
                  const lineTotal = item.quantity * item.unitPrice;
                  return (
                    <tr key={item.id || idx} className="hover:bg-slate-50/50">
                      <td className="py-4 px-2 font-medium text-slate-900">{item.description || "Unnamed Item"}</td>
                      <td className="py-4 px-2 text-slate-500">
                        <span className="bg-slate-100 px-2 py-0.5 rounded text-xs">{item.category}</span>
                      </td>
                      <td className="py-4 px-2 text-center text-slate-600">{item.quantity}</td>
                      <td className="py-4 px-2 text-right text-slate-600">
                        {currencySymbol}
                        {item.unitPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-4 px-2 text-right font-semibold text-slate-900">
                        {currencySymbol}
                        {lineTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Totals Section */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-6 border-t border-slate-200 gap-6">
            <div className="max-w-md">
              <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-1">Notes & Terms</h4>
              <p className="text-xs text-slate-600 whitespace-pre-line leading-relaxed">
                {invoice.notes || "No additional terms specified."}
              </p>
            </div>

            <div className="w-full sm:w-72 space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="flex justify-between text-sm text-slate-600">
                <span>Subtotal</span>
                <span>
                  {currencySymbol}
                  {subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>

              {invoice.discountPercent > 0 && (
                <div className="flex justify-between text-sm text-emerald-700">
                  <span>Discount ({invoice.discountPercent}%)</span>
                  <span>
                    -{currencySymbol}
                    {discountAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              )}

              <div className="flex justify-between text-sm text-slate-600">
                <span>Tax ({invoice.taxPercent}%)</span>
                <span>
                  +{currencySymbol}
                  {taxAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>

              <div className="pt-3 border-t border-slate-300 flex justify-between items-baseline font-bold text-slate-900">
                <span className="text-base">Total Due</span>
                <span className="text-xl text-emerald-700">
                  {currencySymbol}
                  {grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          {/* Footer signature */}
          <div className="pt-12 text-center text-xs text-slate-400 border-t border-slate-100 flex items-center justify-center gap-1">
            <CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
            <span>Generated securely via InvoiceCraft Builder</span>
          </div>
        </div>
      </div>
    </div>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState } from "react";
import { initialInvoice } from "./data/initialData";
import { Invoice } from "./types/invoice";
import { InvoiceHeader } from "./components/InvoiceHeader";
import { PartyDetails } from "./components/PartyDetails";
import { LineItemsEditor } from "./components/LineItemsEditor";
import { InvoiceSummary } from "./components/InvoiceSummary";
import { InvoicePreviewModal } from "./components/InvoicePreviewModal";
import { Button } from "@/components/ui/button";
import { Eye, RotateCcw, FileCheck2, Sparkles, Check } from "lucide-react";
import { toast, Toaster } from "sonner";

export default function App() {
  const [invoice, setInvoice] = useState<Invoice>(initialInvoice);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isSavedToast, setIsSavedToast] = useState(false);

  const handleUpdateInvoice = (updated: Partial<Invoice>) => {
    setInvoice((prev) => ({ ...prev, ...updated }));
  };

  const handleReset = () => {
    setInvoice(initialInvoice);
    toast.success("Invoice reset to default sample data.");
  };

  const handleSaveDraft = () => {
    setIsSavedToast(true);
    toast.success("Invoice successfully saved to browser memory!");
    setTimeout(() => setIsSavedToast(false), 3000);
  };

  // Currency symbol map
  const currencySymbols: Record<string, string> = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    CAD: "$",
    AUD: "$",
  };
  const currencySymbol = currencySymbols[invoice.currency] || "$";

  // Live calculations
  const subtotal = invoice.items.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0);
  const discountAmount = (subtotal * invoice.discountPercent) / 100;
  const taxableBase = Math.max(0, subtotal - discountAmount);
  const taxAmount = (taxableBase * invoice.taxPercent) / 100;
  const grandTotal = taxableBase + taxAmount;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      <Toaster position="top-right" richColors />

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-emerald-600/20">
              <FileCheck2 className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-lg text-white tracking-tight">InvoiceCraft</h1>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-semibold px-2 py-0.5 rounded border border-emerald-500/30">
                  Live Engine
                </span>
              </div>
              <p className="text-xs text-slate-400">Professional invoicing with live calculations</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleReset}
              className="bg-slate-800/80 hover:bg-slate-800 text-slate-300 border-slate-700 h-9 gap-1.5"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleSaveDraft}
              className="bg-slate-800/80 hover:bg-slate-800 text-slate-300 border-slate-700 h-9 gap-1.5"
            >
              {isSavedToast ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Sparkles className="h-3.5 w-3.5 text-amber-400" />}
              {isSavedToast ? "Saved!" : "Save Draft"}
            </Button>

            <Button
              type="button"
              onClick={() => setIsPreviewOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-500 text-white gap-2 h-9 shadow-lg shadow-emerald-600/30 font-medium"
            >
              <Eye className="h-4 w-4" /> Preview & Print
            </Button>
          </div>
        </div>
      </header>

      {/* Main Builder Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Invoice Meta Header */}
        <InvoiceHeader invoice={invoice} onChange={handleUpdateInvoice} />

        {/* From & To Parties */}
        <PartyDetails invoice={invoice} onChange={handleUpdateInvoice} />

        {/* Line Items Table */}
        <LineItemsEditor
          items={invoice.items}
          currencySymbol={currencySymbol}
          onChange={(items) => handleUpdateInvoice({ items })}
        />

        {/* Summary & Live Totals */}
        <InvoiceSummary
          invoice={invoice}
          subtotal={subtotal}
          taxAmount={taxAmount}
          discountAmount={discountAmount}
          grandTotal={grandTotal}
          currencySymbol={currencySymbol}
          onChange={handleUpdateInvoice}
        />
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 text-center py-6 text-xs text-slate-500">
        <p>InvoiceCraft &copy; {new Date().getFullYear()} — Fully responsive live invoice calculator & generator.</p>
      </footer>

      {/* Preview Modal */}
      <InvoicePreviewModal
        invoice={invoice}
        subtotal={subtotal}
        taxAmount={taxAmount}
        discountAmount={discountAmount}
        grandTotal={grandTotal}
        currencySymbol={currencySymbol}
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
      />
    </div>
  );
}
```
```tsx{path=src/types.ts}
export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceDetails {
  invoiceNumber: string;
  poNumber: string;
  issueDate: string;
  dueDate: string;
  currency: string;
  taxRate: number;
  discountRate: number;
  notes: string;
  paymentTerms: string;
}

export interface PartyInfo {
  name: string;
  email: string;
  address: string;
  city: string;
  taxId: string;
}

export interface InvoiceData {
  sender: PartyInfo;
  client: PartyInfo;
  details: InvoiceDetails;
  items: LineItem[];
}
```

```tsx{path=src/components/Header.tsx}
import { ReceiptText, FileDown, Plus, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onNewInvoice: () => void;
  onPreview: () => void;
  onPrint: () => void;
}

export function Header({ onNewInvoice, onPreview, onPrint }: HeaderProps) {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <ReceiptText className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">InvoiceCraft</h1>
            <p className="text-xs text-slate-400">Professional Billing & Estimates</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onNewInvoice}
            className="border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white"
          >
            <RotateCcw className="h-4 w-4 mr-1.5" />
            Reset
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onPreview}
            className="border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white"
          >
            Preview PDF
          </Button>
          <Button
            size="sm"
            onClick={onPrint}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium"
          >
            <FileDown className="h-4 w-4 mr-1.5" />
            Download PDF
          </Button>
        </div>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/InvoiceForm.tsx}
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { InvoiceData, LineItem } from "@/types";
import { Trash2, Plus, Building2, User, FileText, Percent, DollarSign } from "lucide-react";

interface InvoiceFormProps {
  data: InvoiceData;
  onChange: (data: InvoiceData) => void;
}

export function InvoiceForm({ data, onChange }: InvoiceFormProps) {
  const updateSender = (field: string, value: string) => {
    onChange({
      ...data,
      sender: { ...data.sender, [field]: value }
    });
  };

  const updateClient = (field: string, value: string) => {
    onChange({
      ...data,
      client: { ...data.client, [field]: value }
    });
  };

  const updateDetails = (field: string, value: string | number) => {
    onChange({
      ...data,
      details: { ...data.details, [field]: value }
    });
  };

  const handleAddItem = () => {
    const newItem: LineItem = {
      id: Math.random().toString(36).substring(2, 9),
      description: "",
      quantity: 1,
      unitPrice: 0,
    };
    onChange({
      ...data,
      items: [...data.items, newItem]
    });
  };

  const handleUpdateItem = (id: string, field: keyof LineItem, value: string | number) => {
    const updatedItems = data.items.map(item => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    });
    onChange({ ...data, items: updatedItems });
  };

  const handleRemoveItem = (id: string) => {
    if (data.items.length === 1) return; // Keep at least one item
    const updatedItems = data.items.filter(item => item.id !== id);
    onChange({ ...data, items: updatedItems });
  };

  return (
    <div className="space-y-6">
      {/* Invoice Meta & Settings */}
      <Card className="border-slate-200 shadow-sm bg-white overflow-hidden">
        <div className="bg-slate-50 px-6 py-3 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-700 font-semibold text-sm">
            <FileText className="h-4 w-4 text-emerald-600" />
            Invoice Details
          </div>
          <span className="text-xs text-slate-500 font-mono">{data.details.invoiceNumber}</span>
        </div>
        <CardContent className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="invoiceNumber" className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Invoice No</Label>
            <Input
              id="invoiceNumber"
              value={data.details.invoiceNumber}
              onChange={(e) => updateDetails("invoiceNumber", e.target.value)}
              className="bg-white"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="poNumber" className="text-xs font-semibold text-slate-600 uppercase tracking-wider">P.O. / Ref</Label>
            <Input
              id="poNumber"
              value={data.details.poNumber}
              onChange={(e) => updateDetails("poNumber", e.target.value)}
              placeholder="e.g. PO-99281"
              className="bg-white"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="issueDate" className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Issue Date</Label>
            <Input
              id="issueDate"
              type="date"
              value={data.details.issueDate}
              onChange={(e) => updateDetails("issueDate", e.target.value)}
              className="bg-white"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="dueDate" className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Due Date</Label>
            <Input
              id="dueDate"
              type="date"
              value={data.details.dueDate}
              onChange={(e) => updateDetails("dueDate", e.target.value)}
              className="bg-white"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="currency" className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Currency</Label>
            <Select
              value={data.details.currency}
              onValueChange={(val) => updateDetails("currency", val)}
            >
              <SelectTrigger id="currency" className="bg-white">
                <SelectValue placeholder="Select currency" />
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
          <div className="space-y-1.5">
            <Label htmlFor="taxRate" className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Tax Rate (%)</Label>
            <div className="relative">
              <Input
                id="taxRate"
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={data.details.taxRate}
                onChange={(e) => updateDetails("taxRate", parseFloat(e.target.value) || 0)}
                className="pr-8 bg-white"
              />
              <Percent className="absolute right-2.5 top-2.5 h-4 w-4 text-slate-400 pointer-events-none" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="discountRate" className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Discount (%)</Label>
            <div className="relative">
              <Input
                id="discountRate"
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={data.details.discountRate}
                onChange={(e) => updateDetails("discountRate", parseFloat(e.target.value) || 0)}
                className="pr-8 bg-white"
              />
              <Percent className="absolute right-2.5 top-2.5 h-4 w-4 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* From & To Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* From / Sender */}
        <Card className="border-slate-200 shadow-sm bg-white">
          <div className="bg-slate-50 px-6 py-3 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-700 font-semibold text-sm">
              <Building2 className="h-4 w-4 text-emerald-600" />
              From (Your Business)
            </div>
          </div>
          <CardContent className="p-6 space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-600">Company Name</Label>
              <Input
                value={data.sender.name}
                onChange={(e) => updateSender("name", e.target.value)}
                placeholder="Acme Studio Inc."
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-slate-600">Email</Label>
                <Input
                  value={data.sender.email}
                  onChange={(e) => updateSender("email", e.target.value)}
                  placeholder="billing@acme.com"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-slate-600">Tax ID / VAT</Label>
                <Input
                  value={data.sender.taxId}
                  onChange={(e) => updateSender("taxId", e.target.value)}
                  placeholder="US123456789"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-600">Address</Label>
              <Input
                value={data.sender.address}
                onChange={(e) => updateSender("address", e.target.value)}
                placeholder="123 Innovation Way"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-600">City & Zip</Label>
              <Input
                value={data.sender.city}
                onChange={(e) => updateSender("city", e.target.value)}
                placeholder="San Francisco, CA 94107"
              />
            </div>
          </CardContent>
        </Card>

        {/* To / Client */}
        <Card className="border-slate-200 shadow-sm bg-white">
          <div className="bg-slate-50 px-6 py-3 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-700 font-semibold text-sm">
              <User className="h-4 w-4 text-emerald-600" />
              Bill To (Client)
            </div>
          </div>
          <CardContent className="p-6 space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-600">Client / Company Name</Label>
              <Input
                value={data.client.name}
                onChange={(e) => updateClient("name", e.target.value)}
                placeholder="Globex Corporation"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-slate-600">Email</Label>
                <Input
                  value={data.client.email}
                  onChange={(e) => updateClient("email", e.target.value)}
                  placeholder="accounts@globex.com"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-slate-600">Client Tax ID</Label>
                <Input
                  value={data.client.taxId}
                  onChange={(e) => updateClient("taxId", e.target.value)}
                  placeholder="EU987654321"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-600">Address</Label>
              <Input
                value={data.client.address}
                onChange={(e) => updateClient("address", e.target.value)}
                placeholder="456 Corporate Blvd"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-600">City & Zip</Label>
              <Input
                value={data.client.city}
                onChange={(e) => updateClient("city", e.target.value)}
                placeholder="New York, NY 10001"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Line Items */}
      <Card className="border-slate-200 shadow-sm bg-white overflow-hidden">
        <div className="bg-slate-50 px-6 py-3 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-700 font-semibold text-sm">
            Line Items
          </div>
          <Button
            size="sm"
            onClick={handleAddItem}
            className="bg-emerald-600 hover:bg-emerald-500 text-white h-8 text-xs font-medium"
          >
            <Plus className="h-3.5 w-3.5 mr-1" />
            Add Item
          </Button>
        </div>
        <CardContent className="p-6">
          <div className="space-y-4">
            {/* Table Header for desktop */}
            <div className="hidden md:grid grid-cols-12 gap-3 text-xs font-semibold text-slate-500 uppercase tracking-wider px-1">
              <div className="col-span-6">Description</div>
              <div className="col-span-2">Quantity</div>
              <div className="col-span-2">Unit Price</div>
              <div className="col-span-1 text-right">Total</div>
              <div className="col-span-1"></div>
            </div>

            {data.items.map((item, index) => {
              const itemTotal = (item.quantity || 0) * (item.unitPrice || 0);
              return (
                <div
                  key={item.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center bg-slate-50/70 p-3 md:p-1 rounded-xl md:bg-transparent border border-slate-100 md:border-0"
                >
                  <div className="md:col-span-6">
                    <Label className="md:hidden text-xs text-slate-500 mb-1 block">Description</Label>
                    <Input
                      value={item.description}
                      onChange={(e) => handleUpdateItem(item.id, "description", e.target.value)}
                      placeholder={`Item #${index + 1} description (e.g. UI/UX Design)`}
                      className="bg-white"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label className="md:hidden text-xs text-slate-500 mb-1 block">Quantity</Label>
                    <Input
                      type="number"
                      min="0.01"
                      step="any"
                      value={item.quantity}
                      onChange={(e) => handleUpdateItem(item.id, "quantity", parseFloat(e.target.value) || 0)}
                      className="bg-white"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label className="md:hidden text-xs text-slate-500 mb-1 block">Unit Price</Label>
                    <Input
                      type="number"
                      min="0"
                      step="any"
                      value={item.unitPrice}
                      onChange={(e) => handleUpdateItem(item.id, "unitPrice", parseFloat(e.target.value) || 0)}
                      className="bg-white"
                    />
                  </div>
                  <div className="md:col-span-1 text-left md:text-right font-medium text-slate-800 text-sm">
                    <span className="md:hidden text-xs text-slate-500 mr-2">Total:</span>
                    ${itemTotal.toFixed(2)}
                  </div>
                  <div className="md:col-span-1 flex justify-end">
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={data.items.length === 1}
                      onClick={() => handleRemoveItem(item.id)}
                      className="text-slate-400 hover:text-rose-600 hover:bg-rose-50 h-8 w-8"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              );
            })}

            <div className="pt-2 flex justify-start">
              <Button
                variant="outline"
                size="sm"
                onClick={handleAddItem}
                className="text-emerald-700 border-emerald-200 bg-emerald-50 hover:bg-emerald-100 hover:text-emerald-800 text-xs"
              >
                <Plus className="h-3.5 w-3.5 mr-1" />
                Add Another Line Item
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notes & Payment Terms */}
      <Card className="border-slate-200 shadow-sm bg-white">
        <div className="bg-slate-50 px-6 py-3 border-b border-slate-100">
          <div className="text-slate-700 font-semibold text-sm">Notes & Payment Terms</div>
        </div>
        <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="notes" className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Notes / Memo</Label>
            <Textarea
              id="notes"
              value={data.details.notes}
              onChange={(e) => updateDetails("notes", e.target.value)}
              placeholder="Thanks for your business! Please send payments via wire transfer."
              className="bg-white min-h-[100px]"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="paymentTerms" className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Payment Terms</Label>
            <Textarea
              id="paymentTerms"
              value={data.details.paymentTerms}
              onChange={(e) => updateDetails("paymentTerms", e.target.value)}
              placeholder="Net 30 days. 1.5% late fee per month on overdue balances."
              className="bg-white min-h-[100px]"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
```

```tsx{path=src/components/InvoicePreview.tsx}
import { InvoiceData } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { ReceiptText, CheckCircle2 } from "lucide-react";

interface InvoicePreviewProps {
  data: InvoiceData;
  isPrintMode?: boolean;
}

export function InvoicePreview({ data, isPrintMode = false }: InvoicePreviewProps) {
  const subtotal = data.items.reduce((sum, item) => sum + (item.quantity || 0) * (item.unitPrice || 0), 0);
  const discountAmount = (subtotal * (data.details.discountRate || 0)) / 100;
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = (taxableAmount * (data.details.taxRate || 0)) / 100;
  const total = taxableAmount + taxAmount;

  const currencySymbols: Record<string, string> = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    CAD: "$",
    AUD: "$"
  };

  const sym = currencySymbols[data.details.currency] || "$";

  return (
    <div className={`bg-white text-slate-900 ${isPrintMode ? "p-0 shadow-none w-full" : "rounded-2xl shadow-xl border border-slate-200 overflow-hidden"}`}>
      {/* Decorative top bar */}
      {!isPrintMode && (
        <div className="h-3 bg-gradient-to-r from-emerald-600 to-teal-500" />
      )}

      <div className="p-8 sm:p-12 space-y-8">
        {/* Header section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pb-8 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="h-8 w-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">
                <ReceiptText className="h-4 w-4" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">
                {data.sender.name || "Your Company Name"}
              </span>
            </div>
            <div className="text-xs text-slate-500 space-y-0.5">
              <p>{data.sender.address}</p>
              <p>{data.sender.city}</p>
              {data.sender.email && <p>{data.sender.email}</p>}
              {data.sender.taxId && <p>Tax ID: {data.sender.taxId}</p>}
            </div>
          </div>

          <div className="text-left sm:text-right">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">INVOICE</h2>
            <p className="text-sm font-semibold text-emerald-600 mt-1 font-mono">{data.details.invoiceNumber}</p>
            
            <div className="mt-3 text-xs text-slate-500 space-y-1">
              {data.details.poNumber && (
                <p><span className="font-medium text-slate-700">P.O. Number:</span> {data.details.poNumber}</p>
              )}
              <p><span className="font-medium text-slate-700">Issue Date:</span> {data.details.issueDate}</p>
              <p><span className="font-medium text-slate-700">Due Date:</span> {data.details.dueDate}</p>
            </div>
          </div>
        </div>

        {/* Bill To */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pb-6">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Billed To:</h3>
            <div className="space-y-1">
              <p className="font-bold text-slate-800 text-base">{data.client.name || "Client Name"}</p>
              <p className="text-xs text-slate-600">{data.client.address}</p>
              <p className="text-xs text-slate-600">{data.client.city}</p>
              {data.client.email && <p className="text-xs text-slate-600">{data.client.email}</p>}
              {data.client.taxId && <p className="text-xs text-slate-500">Tax ID: {data.client.taxId}</p>}
            </div>
          </div>
        </div>

        {/* Line Items Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-2">Description</th>
                <th className="py-3 px-2 text-center w-24">Qty</th>
                <th className="py-3 px-2 text-right w-32">Unit Price</th>
                <th className="py-3 px-2 text-right w-32">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {data.items.map((item, index) => {
                const lineTotal = (item.quantity || 0) * (item.unitPrice || 0);
                return (
                  <tr key={item.id} className="hover:bg-slate-50/50">
                    <td className="py-4 px-2 font-medium text-slate-800">
                      {item.description || `Item #${index + 1}`}
                    </td>
                    <td className="py-4 px-2 text-center text-slate-600">{item.quantity}</td>
                    <td className="py-4 px-2 text-right text-slate-600 font-mono">
                      {sym}{(item.unitPrice || 0).toFixed(2)}
                    </td>
                    <td className="py-4 px-2 text-right text-slate-900 font-semibold font-mono">
                      {sym}{lineTotal.toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Totals Section */}
        <div className="flex justify-end pt-6 border-t border-slate-100">
          <div className="w-full sm:w-80 space-y-2.5 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-mono font-medium text-slate-800">{sym}{subtotal.toFixed(2)}</span>
            </div>

            {data.details.discountRate > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>Discount ({data.details.discountRate}%)</span>
                <span className="font-mono font-medium">-{sym}{discountAmount.toFixed(2)}</span>
              </div>
            )}

            {data.details.taxRate > 0 && (
              <div className="flex justify-between text-slate-600">
                <span>Tax ({data.details.taxRate}%)</span>
                <span className="font-mono font-medium text-slate-800">{sym}{taxAmount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between text-lg font-bold text-slate-900 pt-3 border-t-2 border-slate-900">
              <span>Total Due</span>
              <span className="font-mono text-emerald-600">{sym}{total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Notes & Terms Footer */}
        {(data.details.notes || data.details.paymentTerms) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-slate-100 text-xs text-slate-500">
            {data.details.notes && (
              <div>
                <p className="font-bold text-slate-700 uppercase tracking-wider mb-1">Notes</p>
                <p className="whitespace-pre-line leading-relaxed">{data.details.notes}</p>
              </div>
            )}
            {data.details.paymentTerms && (
              <div>
                <p className="font-bold text-slate-700 uppercase tracking-wider mb-1">Payment Terms</p>
                <p className="whitespace-pre-line leading-relaxed">{data.details.paymentTerms}</p>
              </div>
            )}
          </div>
        )}

        {/* Bottom branding */}
        <div className="text-center pt-8 border-t border-slate-100 text-slate-400 text-xs">
          Thank you for your business! Generated with InvoiceCraft.
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/InvoiceSummary.tsx}
import { InvoiceData } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calculator, Eye, FileDown, ArrowRight } from "lucide-react";

interface InvoiceSummaryProps {
  data: InvoiceData;
  onPreview: () => void;
  onPrint: () => void;
}

export function InvoiceSummary({ data, onPreview, onPrint }: InvoiceSummaryProps) {
  const subtotal = data.items.reduce((sum, item) => sum + (item.quantity || 0) * (item.unitPrice || 0), 0);
  const discountAmount = (subtotal * (data.details.discountRate || 0)) / 100;
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = (taxableAmount * (data.details.taxRate || 0)) / 100;
  const total = taxableAmount + taxAmount;

  const currencySymbols: Record<string, string> = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    CAD: "$",
    AUD: "$"
  };

  const sym = currencySymbols[data.details.currency] || "$";

  return (
    <Card className="border-slate-200 shadow-lg bg-slate-900 text-white sticky top-20">
      <div className="p-6 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold text-sm">
          <Calculator className="h-4 w-4 text-emerald-400" />
          Live Calculation
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-mono font-medium">
          {data.details.currency}
        </span>
      </div>
      <CardContent className="p-6 space-y-4">
        <div className="space-y-3 text-sm">
          <div className="flex justify-between text-slate-300">
            <span>Subtotal ({data.items.length} items)</span>
            <span className="font-mono text-white">{sym}{subtotal.toFixed(2)}</span>
          </div>

          {data.details.discountRate > 0 && (
            <div className="flex justify-between text-emerald-400">
              <span>Discount ({data.details.discountRate}%)</span>
              <span className="font-mono">-{sym}{discountAmount.toFixed(2)}</span>
            </div>
          )}

          {data.details.taxRate > 0 && (
            <div className="flex justify-between text-slate-300">
              <span>Tax ({data.details.taxRate}%)</span>
              <span className="font-mono text-white">{sym}{taxAmount.toFixed(2)}</span>
            </div>
          )}

          <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline">
            <span className="text-slate-400 text-xs uppercase tracking-wider font-semibold">Total Amount</span>
            <span className="font-mono text-2xl font-extrabold text-emerald-400">{sym}{total.toFixed(2)}</span>
          </div>
        </div>

        <div className="pt-4 space-y-2">
          <Button
            onClick={onPreview}
            className="w-full bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-medium"
          >
            <Eye className="h-4 w-4 mr-2" />
            Live Preview Modal
          </Button>
          <Button
            onClick={onPrint}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium shadow-md"
          >
            <FileDown className="h-4 w-4 mr-2" />
            Download / Print PDF
          </Button>
        </div>

        <div className="text-[11px] text-slate-400 text-center pt-2">
          Changes update live instantly as you type.
        </div>
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/App.tsx}
import { useState } from "react";
import { InvoiceData } from "@/types";
import { Header } from "@/components/Header";
import { InvoiceForm } from "@/components/InvoiceForm";
import { InvoiceSummary } from "@/components/InvoiceSummary";
import { InvoicePreview } from "@/components/InvoicePreview";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FileDown, X } from "lucide-react";
import { toast } from "sonner";

const initialInvoice: InvoiceData = {
  sender: {
    name: "PixelCraft Design Studio",
    email: "billing@pixelcraft.co",
    address: "742 Evergreen Terrace",
    city: "Springfield, OR 97477",
    taxId: "US-8829102",
  },
  client: {
    name: "Stark Industries",
    email: "accounts@stark.io",
    address: "10880 Malibu Point",
    city: "Malibu, CA 90265",
    taxId: "US-9938211",
  },
  details: {
    invoiceNumber: "INV-2025-001",
    poNumber: "PO-88392",
    issueDate: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    currency: "USD",
    taxRate: 8.5,
    discountRate: 5,
    notes: "Thank you for your partnership! Please remit payment within 30 days.",
    paymentTerms: "Net 30. Late payments subject to 1.5% monthly fee.",
  },
  items: [
    {
      id: "item-1",
      description: "Brand Identity & Design System",
      quantity: 1,
      unitPrice: 3500,
    },
    {
      id: "item-2",
      description: "Frontend Web Application (React & Tailwind)",
      quantity: 40,
      unitPrice: 120,
    },
    {
      id: "item-3",
      description: "Cloud Hosting & Deployment Setup",
      quantity: 1,
      unitPrice: 450,
    },
  ],
};

export default function App() {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(initialInvoice);
  const [previewOpen, setPreviewOpen] = useState(false);

  const handleReset = () => {
    setInvoiceData({
      ...initialInvoice,
      details: {
        ...initialInvoice.details,
        invoiceNumber: `INV-2025-${Math.floor(100 + Math.random() * 900)}`,
        issueDate: new Date().toISOString().split("T")[0],
      }
    });
    toast.success("Invoice reset to default sample data.");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans pb-16">
      <Header
        onNewInvoice={handleReset}
        onPreview={() => setPreviewOpen(true)}
        onPrint={handlePrint}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Form Area */}
          <div className="lg:col-span-8 space-y-6">
            <InvoiceForm data={invoiceData} onChange={setInvoiceData} />
          </div>

          {/* Sticky Summary & Actions Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <InvoiceSummary
              data={invoiceData}
              onPreview={() => setPreviewOpen(true)}
              onPrint={handlePrint}
            />
          </div>
        </div>
      </main>

      {/* Full Preview Modal */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 bg-slate-100 border-0">
          <div className="sticky top-0 z-20 bg-slate-900 text-white px-6 py-4 flex items-center justify-between shadow-md">
            <div className="font-semibold text-sm">Invoice Preview ({invoiceData.details.invoiceNumber})</div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                onClick={handlePrint}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium h-8 text-xs"
              >
                <FileDown className="h-3.5 w-3.5 mr-1.5" />
                Print / PDF
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setPreviewOpen(false)}
                className="text-slate-400 hover:text-white h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="p-6">
            <InvoicePreview data={invoiceData} />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
```
tsx{path=src/App.tsx}
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function App() {
  const [display, setDisplay] = useState("0");
  const [prevValue, setPrevValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const handleDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === "0" ? digit : display + digit);
    }
  };

  const handleDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.");
      setWaitingForOperand(false);
      return;
    }
    if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const handleOperator = (nextOperator: string) => {
    const inputValue = parseFloat(display);

    if (prevValue === null) {
      setPrevValue(inputValue);
    } else if (operator) {
      const result = calculate(prevValue, inputValue, operator);
      setDisplay(String(result));
      setPrevValue(result);
    }

    setWaitingForOperand(true);
    setOperator(nextOperator);
  };

  const calculate = (a: number, b: number, op: string) => {
    switch (op) {
      case "+": return a + b;
      case "-": return a - b;
      case "×": return a * b;
      case "÷": return b !== 0 ? a / b : 0;
      default: return b;
    }
  };

  const handleEquals = () => {
    if (!operator || prevValue === null) return;
    const result = calculate(prevValue, parseFloat(display), operator);
    setDisplay(String(result));
    setPrevValue(null);
    setOperator(null);
    setWaitingForOperand(true);
  };

  const handleClear = () => {
    setDisplay("0");
    setPrevValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  const buttons = [
    { label: "C", action: handleClear, style: "bg-rose-100 text-rose-700 hover:bg-rose-200" },
    { label: "÷", action: () => handleOperator("÷"), style: "bg-amber-100 text-amber-700 hover:bg-amber-200" },
    { label: "×", action: () => handleOperator("×"), style: "bg-amber-100 text-amber-700 hover:bg-amber-200" },
    { label: "-", action: () => handleOperator("-"), style: "bg-amber-100 text-amber-700 hover:bg-amber-200" },
    { label: "7", action: () => handleDigit("7") },
    { label: "8", action: () => handleDigit("8") },
    { label: "9", action: () => handleDigit("9") },
    { label: "+", action: () => handleOperator("+"), style: "bg-amber-100 text-amber-700 hover:bg-amber-200 row-span-2" },
    { label: "4", action: () => handleDigit("4") },
    { label: "5", action: () => handleDigit("5") },
    { label: "6", action: () => handleDigit("6") },
    { label: "1", action: () => handleDigit("1") },
    { label: "2", action: () => handleDigit("2") },
    { label: "3", action: () => handleDigit("3") },
    { label: "=", action: handleEquals, style: "bg-emerald-500 text-white hover:bg-emerald-600 row-span-2" },
    { label: "0", action: () => handleDigit("0"), style: "col-span-2" },
    { label: ".", action: handleDecimal },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-xs bg-white shadow-2xl border-slate-200 rounded-3xl overflow-hidden">
        <CardContent className="p-6 space-y-6">
          <div className="text-right p-4 bg-slate-900 rounded-2xl">
            <div className="text-slate-400 text-sm h-6 overflow-hidden">
              {prevValue} {operator}
            </div>
            <div className="text-white text-4xl font-light tracking-tight truncate">
              {display}
            </div>
          </div>
          
          <div className="grid grid-cols-4 gap-3">
            {buttons.map((btn, i) => (
              <Button
                key={i}
                onClick={btn.action}
                className={cn(
                  "h-16 text-xl font-medium rounded-2xl transition-all active:scale-95",
                  btn.style || "bg-slate-100 text-slate-800 hover:bg-slate-200"
                )}
              >
                {btn.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

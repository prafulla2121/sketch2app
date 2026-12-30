tsx{path=src/App.tsx}
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { UserCircle } from "lucide-react";

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempted with:", { email, password });
    alert("Login submitted! Check console for details.");
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#F9F9F9] p-4">
      <Card className="w-full max-w-sm shadow-xl border-0 rounded-2xl overflow-hidden">
        <CardHeader className="flex flex-col items-center pt-8 pb-2">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
            <UserCircle size={64} strokeWidth={1} />
          </div>
          <h1 className="text-2xl font-bold text-[#333333]">Welcome back</h1>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-[#333333]">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-[#CCCCCC] focus-visible:ring-1 focus-visible:ring-[#0056b3]"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium text-[#333333]">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-[#CCCCCC] focus-visible:ring-1 focus-visible:ring-[#0056b3]"
                required
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-[#0056b3] hover:bg-[#004494] text-white font-semibold py-6 mt-2 rounded-lg"
            >
              LOG IN
            </Button>
          </form>
        </CardContent>

        <CardFooter className="flex flex-col gap-3 pb-8">
          <button 
            onClick={() => alert("Redirecting to password recovery...")}
            className="text-sm text-[#0056b3] hover:underline font-medium"
          >
            forgot password?
          </button>
          <button 
            onClick={() => alert("Redirecting to sign up...")}
            className="text-sm text-[#333333] hover:underline"
          >
            Don't have an account? <span className="font-bold text-[#0056b3]">sign up</span>
          </button>
        </CardFooter>
      </Card>
    </div>
  );
}
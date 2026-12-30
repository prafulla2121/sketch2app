tsx{path=src/App.tsx}
import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Hash, Send, Search, Settings, Plus, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const CHANNELS = ["general", "design-talk", "engineering", "random", "coffee-break"];

const INITIAL_MESSAGES = [
  { id: 1, user: "Alex", avatar: "A", text: "Has anyone checked the new design system?", time: "10:30 AM" },
  { id: 2, user: "Sam", avatar: "S", text: "Yeah, it looks pretty clean. The typography scale is much better.", time: "10:32 AM" },
  { id: 3, user: "Jordan", avatar: "J", text: "Agreed. I'm starting to implement the buttons today.", time: "10:35 AM" },
];

export default function App() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [activeChannel, setActiveChannel] = useState("general");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessage = {
      id: Date.now(),
      user: "You",
      avatar: "Y",
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([...messages, newMessage]);
    setInput("");
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-200 flex flex-col p-4">
        <div className="flex items-center gap-2 mb-8 px-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-white">C</div>
          <h1 className="font-bold text-lg tracking-tight text-white">CollabHub</h1>
        </div>
        
        <div className="flex-1 space-y-1">
          <p className="text-xs font-semibold uppercase text-slate-500 px-2 mb-2">Channels</p>
          {CHANNELS.map((c) => (
            <button
              key={c}
              onClick={() => setActiveChannel(c)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                activeChannel === c ? "bg-emerald-600 text-white" : "hover:bg-slate-800 text-slate-400"
              )}
            >
              <Hash className="w-4 h-4" />
              {c}
            </button>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-4 mt-4">
          <Button variant="ghost" className="w-full justify-start gap-2 text-slate-400 hover:text-white">
            <Settings className="w-4 h-4" /> Settings
          </Button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col bg-white border-l border-slate-200 shadow-xl">
        <header className="h-16 border-b border-slate-100 flex items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <Hash className="text-emerald-600 w-5 h-5" />
            <h2 className="text-xl font-bold">{activeChannel}</h2>
          </div>
          <div className="flex items-center gap-4">
            <Search className="w-5 h-5 text-slate-400" />
            <Avatar className="w-8 h-8 border border-slate-200">
              <AvatarImage src="" />
              <AvatarFallback className="bg-emerald-100 text-emerald-700 font-bold">Y</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg) => (
            <div key={msg.id} className="flex gap-4 group">
              <Avatar className="w-10 h-10 mt-1">
                <AvatarFallback className="bg-slate-100 text-slate-600 font-semibold">{msg.avatar}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-sm">{msg.user}</span>
                  <span className="text-xs text-slate-400">{msg.time}</span>
                </div>
                <p className="text-slate-700 mt-0.5 leading-relaxed">{msg.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-slate-100">
          <div className="flex gap-2 bg-slate-100 p-1.5 rounded-xl">
            <Button variant="ghost" size="icon" className="text-slate-500">
              <Plus className="w-5 h-5" />
            </Button>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder={`Message #${activeChannel}...`}
              className="border-none bg-transparent shadow-none focus-visible:ring-0"
            />
            <Button 
              onClick={handleSend}
              className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg px-6"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

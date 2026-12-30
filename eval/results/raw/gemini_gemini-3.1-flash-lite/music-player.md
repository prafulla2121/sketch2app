```tsx{path=src/App.tsx}
import React, { useState, useEffect } from "react";
import { Play, Pause, SkipForward, SkipBack, Music, Heart, Volume2, ListMusic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const PLAYLIST = [
  { id: 1, title: "Midnight City", artist: "M83", duration: 243 },
  { id: 2, title: "Starboy", artist: "The Weeknd", duration: 230 },
  { id: 3, title: "Levitating", artist: "Dua Lipa", duration: 203 },
  { id: 4, title: "Blinding Lights", artist: "The Weeknd", duration: 200 },
];

export default function App() {
  const [currentTrack, setCurrentTrack] = useState(PLAYLIST[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 flex items-center justify-center font-sans">
      <div className="w-full max-w-md space-y-6">
        {/* Now Playing Card */}
        <Card className="bg-slate-900 border-slate-800 shadow-2xl rounded-3xl overflow-hidden">
          <div className="aspect-square bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Music size={80} className="text-white/20" />
          </div>
          <CardContent className="p-6 space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">{currentTrack.title}</h2>
                <p className="text-slate-400">{currentTrack.artist}</p>
              </div>
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-rose-500">
                <Heart size={20} />
              </Button>
            </div>

            <div className="space-y-2">
              <Progress value={progress} className="h-1.5 bg-slate-800" />
              <div className="flex justify-between text-xs text-slate-500 font-mono">
                <span>0:00</span>
                <span>{Math.floor(currentTrack.duration / 60)}:00</span>
              </div>
            </div>

            <div className="flex justify-center items-center gap-6">
              <Button variant="ghost" size="icon" className="text-slate-400">
                <SkipBack size={24} />
              </Button>
              <Button 
                className="h-16 w-16 rounded-full bg-white text-slate-950 hover:bg-slate-200"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
              </Button>
              <Button variant="ghost" size="icon" className="text-slate-400">
                <SkipForward size={24} />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Playlist */}
        <div className="bg-slate-900/50 rounded-2xl border border-slate-800 p-4">
          <div className="flex items-center gap-2 mb-4 px-2 text-slate-400">
            <ListMusic size={18} />
            <span className="text-sm font-medium uppercase tracking-wider">Up Next</span>
          </div>
          <div className="space-y-1">
            {PLAYLIST.map((track) => (
              <button
                key={track.id}
                onClick={() => setCurrentTrack(track)}
                className={cn(
                  "w-full flex items-center justify-between p-3 rounded-xl transition-colors",
                  currentTrack.id === track.id ? "bg-slate-800" : "hover:bg-slate-800/50"
                )}
              >
                <div className="text-left">
                  <div className="font-medium">{track.title}</div>
                  <div className="text-xs text-slate-500">{track.artist}</div>
                </div>
                <div className="text-xs text-slate-600 font-mono">
                  {Math.floor(track.duration / 60)}:00
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
```
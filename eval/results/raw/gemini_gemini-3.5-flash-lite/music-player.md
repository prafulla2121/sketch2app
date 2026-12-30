```tsx{path=src/types/music.ts}
export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  durationSeconds: number;
  coverUrl: string;
  genre: string;
  lyrics: string[];
}

export type RepeatMode = 'off' | 'all' | 'one';
```

```tsx{path=src/data/playlist.ts}
import { Song } from '@/types/music';

export const INITIAL_PLAYLIST: Song[] = [
  {
    id: '1',
    title: 'Neon Midnight',
    artist: 'Synthetica',
    album: 'Cyber Horizons',
    duration: '3:45',
    durationSeconds: 225,
    coverUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80',
    genre: 'Synthwave',
    lyrics: [
      'Neon lights reflections in the rain',
      'Electric pulses rushing through my vein',
      'Midnight hour, city comes alive',
      'We are glowing shadows in the drive',
      'Just keep driving till the morning sun',
      'Our cyber journey has just begun...'
    ]
  },
  {
    id: '2',
    title: 'Coffee & Vinyl',
    artist: 'Lo-Fi Panda',
    album: 'Rainy Afternoon Sessions',
    duration: '2:50',
    durationSeconds: 170,
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop&q=80',
    genre: 'Lo-Fi',
    lyrics: [
      'Steam rising from the porcelain cup',
      'Old records playing softly now',
      'Watching raindrops slide the window glass',
      'Peaceful moments that we hope will last...',
    ]
  },
  {
    id: '3',
    title: 'Starlight Odyssey',
    artist: 'AstraNova',
    album: 'Deep Space Echoes',
    duration: '4:12',
    durationSeconds: 252,
    coverUrl: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=400&auto=format&fit=crop&q=80',
    genre: 'Ambient',
    lyrics: [
      'Floating past the rings of Saturn now',
      'Silent galaxies spin round and round',
      'Starlight painting auroras in the dark',
      'We left behind a tiny golden spark...'
    ]
  },
  {
    id: '4',
    title: 'Urban Groove',
    artist: 'The Frequency',
    album: 'Concrete Jungle',
    duration: '3:20',
    durationSeconds: 200,
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&auto=format&fit=crop&q=80',
    genre: 'Funk / Groove',
    lyrics: [
      'Step to the rhythm on the pavement floor',
      'Brass section echoing right through the door',
      'Feel the bassline shaking up your soul',
      'Lose your worries, let the music roll...'
    ]
  },
  {
    id: '5',
    title: 'Ethereal Echo',
    artist: 'Celeste',
    album: 'Whispers in Mist',
    duration: '3:55',
    durationSeconds: 235,
    coverUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop&q=80',
    genre: 'Dream Pop',
    lyrics: [
      'Echoes bouncing off the canyon wall',
      'Listen closely to the gentle call',
      'Colors melting in the evening haze',
      'Lost inside these everlasting days...'
    ]
  }
];
```

```tsx{path=src/components/Header.tsx}
import { Headphones, Sparkles, Volume2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  activeGenre: string;
  onSelectGenre: (genre: string) => void;
  genres: string[];
}

export function Header({ activeGenre, onSelectGenre, genres }: HeaderProps) {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-emerald-950/20">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-500/25 text-white">
          <Headphones className="h-6 w-6" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 font-serif">AuraStream</h1>
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-700 bg-emerald-50/50 gap-1">
              <Sparkles className="h-3 w-3" /> Hi-Fi
            </Badge>
          </div>
          <p className="text-sm text-slate-500">Immersive acoustic experience</p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
        {genres.map((genre) => {
          const isActive = activeGenre === genre;
          return (
            <Button
              key={genre}
              variant={isActive ? "default" : "outline"}
              size="sm"
              onClick={() => onSelectGenre(genre)}
              className={`rounded-xl text-xs font-medium transition-all ${
                isActive
                  ? "bg-emerald-800 hover:bg-emerald-900 text-white shadow-md shadow-emerald-900/20"
                  : "bg-white/80 border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              {genre}
            </Button>
          );
        })}
      </div>
    </header>
  );
}
```

```tsx{path=src/components/NowPlaying.tsx}
import { useState } from 'react';
import { Song, RepeatMode } from '@/types/music';
import { 
  Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, 
  Heart, Volume2, VolumeX, ListMusic, Sparkles, Mic2 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';

interface NowPlayingProps {
  currentSong: Song;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  progress: number;
  durationSeconds: number;
  onSeek: (newTime: number) => void;
  volume: number;
  onVolumeChange: (vol: number) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  isShuffle: boolean;
  onToggleShuffle: () => void;
  repeatMode: RepeatMode;
  onToggleRepeat: () => void;
}

export function NowPlaying({
  currentSong,
  isPlaying,
  onTogglePlay,
  onNext,
  onPrev,
  progress,
  durationSeconds,
  onSeek,
  volume,
  onVolumeChange,
  isMuted,
  onToggleMute,
  isShuffle,
  onToggleShuffle,
  repeatMode,
  onToggleRepeat,
}: NowPlayingProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = Math.floor(secs % 60);
    return `${mins}:${remainingSecs < 10 ? '0' : ''}${remainingSecs}`;
  };

  const handleSliderChange = (vals: number[]) => {
    onSeek(vals[0]);
  };

  const handleVolumeSlider = (vals: number[]) => {
    onVolumeChange(vals[0]);
  };

  return (
    <Card className="border-emerald-950/10 shadow-xl bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/40 rounded-3xl overflow-hidden relative backdrop-blur-md">
      {/* Ambient background glow matching album art vibe */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <CardContent className="p-6 md:p-8 flex flex-col gap-6 relative z-10">
        
        {/* Top bar of card: genre & like */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
              {currentSong.genre}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowLyrics(!showLyrics)}
              className={`rounded-full h-9 w-9 transition-colors ${
                showLyrics ? 'bg-emerald-100 text-emerald-800' : 'text-slate-500 hover:bg-slate-100'
              }`}
              title="Toggle Lyrics"
            >
              <Mic2 className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsLiked(!isLiked)}
              className={`rounded-full h-9 w-9 transition-colors ${
                isLiked ? 'text-rose-500 bg-rose-50 hover:bg-rose-100' : 'text-slate-400 hover:bg-slate-100'
              }`}
            >
              <Heart className={`h-4 w-4 ${isLiked ? 'fill-rose-500' : ''}`} />
            </Button>
          </div>
        </div>

        {/* Main interactive area: Album Art or Lyrics */}
        <div className="flex flex-col md:flex-row gap-8 items-center justify-center my-2">
          <div className="relative group perspective-1000">
            <div className={`w-64 h-64 md:w-72 md:h-72 rounded-2xl overflow-hidden shadow-2xl shadow-emerald-950/20 transition-all duration-500 ${isPlaying ? 'scale-105 shadow-emerald-900/30' : 'scale-100'}`}>
              {showLyrics ? (
                <div className="w-full h-full bg-slate-900 text-slate-100 p-6 flex flex-col justify-center items-center text-center rounded-2xl overflow-y-auto scrollbar-none">
                  <div className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3 flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> Live Lyrics
                  </div>
                  <div className="space-y-2 text-sm italic font-serif">
                    {currentSong.lyrics.map((line, idx) => (
                      <p key={idx} className={idx === 1 ? 'text-emerald-300 font-semibold' : 'text-slate-300 opacity-80'}>
                        "{line}"
                      </p>
                    ))}
                  </div>
                </div>
              ) : (
                <img
                  src={currentSong.coverUrl}
                  alt={currentSong.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
            </div>
            {/* Spinning vinyl effect peek if playing */}
            {isPlaying && !showLyrics && (
              <div className="absolute -right-6 top-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-slate-900 border-4 border-slate-800 shadow-2xl -z-10 animate-spin-slow hidden md:flex items-center justify-center opacity-80">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-400 border-2 border-white/20 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-slate-950" />
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left flex-1 space-y-3 w-full">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold font-serif text-slate-900 tracking-tight">
                {currentSong.title}
              </h2>
              <p className="text-lg font-medium text-emerald-700 mt-1">
                {currentSong.artist}
              </p>
              <p className="text-sm text-slate-400">
                {currentSong.album}
              </p>
            </div>

            {/* Audio Visualizer bars */}
            <div className="flex items-end gap-1 h-8 pt-2">
              {[40, 70, 30, 90, 60, 80, 50, 95, 45, 65, 35].map((height, i) => (
                <span
                  key={i}
                  style={{ height: isPlaying ? `${Math.max(15, (height * Math.random() + 20))}px` : '4px' }}
                  className={`w-1.5 rounded-full transition-all duration-200 ${
                    isPlaying ? 'bg-emerald-600 animate-pulse' : 'bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Progress bar section */}
        <div className="space-y-2">
          <Slider
            value={[progress]}
            max={durationSeconds}
            step={1}
            onValueChange={handleSliderChange}
            className="cursor-pointer py-2"
          />
          <div className="flex justify-between text-xs font-medium text-slate-500">
            <span>{formatTime(progress)}</span>
            <span>{currentSong.duration}</span>
          </div>
        </div>

        {/* Controls and Volume */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          
          {/* Secondary playback toggles */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleShuffle}
              className={`rounded-full h-10 w-10 ${
                isShuffle ? 'text-emerald-700 bg-emerald-100' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
              }`}
              title="Shuffle"
            >
              <Shuffle className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleRepeat}
              className={`rounded-full h-10 w-10 ${
                repeatMode !== 'off' ? 'text-emerald-700 bg-emerald-100' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
              }`}
              title={`Repeat: ${repeatMode}`}
            >
              <Repeat className="h-4 w-4" />
              {repeatMode === 'one' && (
                <span className="absolute text-[9px] font-bold mt-3">1</span>
              )}
            </Button>
          </div>

          {/* Primary Playback controls */}
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={onPrev}
              className="rounded-full h-11 w-11 border-slate-200 bg-white shadow-sm hover:bg-slate-50 hover:text-emerald-700 text-slate-700"
            >
              <SkipBack className="h-5 w-5" />
            </Button>
            
            <Button
              size="icon"
              onClick={onTogglePlay}
              className="rounded-full h-16 w-16 bg-gradient-to-br from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white shadow-xl shadow-emerald-700/30 transition-transform active:scale-95"
            >
              {isPlaying ? (
                <Pause className="h-7 w-7" />
              ) : (
                <Play className="h-7 w-7 translate-x-0.5" />
              )}
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={onNext}
              className="rounded-full h-11 w-11 border-slate-200 bg-white shadow-sm hover:bg-slate-50 hover:text-emerald-700 text-slate-700"
            >
              <SkipForward className="h-5 w-5" />
            </Button>
          </div>

          {/* Volume control */}
          <div className="flex items-center gap-3 w-full sm:w-44 justify-end">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleMute}
              className="h-8 w-8 text-slate-500 hover:text-slate-800"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-4 w-4 text-rose-500" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </Button>
            <Slider
              value={[isMuted ? 0 : volume]}
              max={100}
              step={1}
              onValueChange={handleVolumeSlider}
              className="w-24 cursor-pointer"
            />
            <span className="text-xs text-slate-400 w-8 text-right">
              {isMuted ? 0 : volume}%
            </span>
          </div>

        </div>

      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/components/PlaylistView.tsx}
import { useState } from 'react';
import { Song } from '@/types/music';
import { Play, Pause, Music, Search, Plus, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface PlaylistViewProps {
  songs: Song[];
  currentSong: Song;
  isPlaying: boolean;
  onSelectSong: (song: Song) => void;
  onTogglePlay: () => void;
  onAddSong: (song: Song) => void;
}

export function PlaylistView({
  songs,
  currentSong,
  isPlaying,
  onSelectSong,
  onTogglePlay,
  onAddSong,
}: PlaylistViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newArtist, setNewArtist] = useState('');
  const [newGenre, setNewGenre] = useState('Synthwave');

  const filteredSongs = songs.filter(
    (s) =>
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.genre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddNew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newArtist.trim()) return;

    const newSong: Song = {
      id: Date.now().toString(),
      title: newTitle,
      artist: newArtist,
      album: 'Custom Uploads',
      duration: '3:30',
      durationSeconds: 210,
      coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&auto=format&fit=crop&q=80',
      genre: newGenre,
      lyrics: [
        'Custom track playing live in your queue',
        'Brought right into your personal studio',
        'Enjoy the custom acoustic flow...'
      ]
    };

    onAddSong(newSong);
    setNewTitle('');
    setNewArtist('');
    setShowAddModal(false);
  };

  return (
    <Card className="border-emerald-950/10 shadow-lg bg-white/90 backdrop-blur-md rounded-3xl">
      <CardHeader className="pb-4 border-b border-slate-100">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="text-xl font-serif font-bold text-slate-900 flex items-center gap-2">
              <Music className="h-5 w-5 text-emerald-600" />
              Queue & Playlist
            </CardTitle>
            <p className="text-xs text-slate-500 mt-0.5">
              {songs.length} tracks available in library
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-56">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search songs or artists..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-slate-50 border-slate-200 text-xs rounded-xl focus-visible:ring-emerald-500"
              />
            </div>
            <Button
              size="sm"
              onClick={() => setShowAddModal(!showAddModal)}
              className="bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl gap-1 text-xs shrink-0"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </Button>
          </div>
        </div>

        {/* Add Song Inline Drawer */}
        {showAddModal && (
          <form onSubmit={handleAddNew} className="mt-4 p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-3 animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-900 flex items-center gap-1">
                <Sparkles className="h-3 w-3" /> Add Custom Track
              </span>
              <button 
                type="button" 
                onClick={() => setShowAddModal(false)}
                className="text-xs text-slate-400 hover:text-slate-700"
              >
                Cancel
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <Input
                placeholder="Song Title"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="bg-white text-xs rounded-xl"
                required
              />
              <Input
                placeholder="Artist Name"
                value={newArtist}
                onChange={(e) => setNewArtist(e.target.value)}
                className="bg-white text-xs rounded-xl"
                required
              />
              <Button type="submit" className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs rounded-xl">
                Save to Playlist
              </Button>
            </div>
          </form>
        )}
      </CardHeader>

      <CardContent className="p-0">
        <div className="divide-y divide-slate-100 max-h-[420px] overflow-y-auto">
          {filteredSongs.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-sm">
              No matching tracks found. Try another search term.
            </div>
          ) : (
            filteredSongs.map((song, index) => {
              const isCurrent = currentSong.id === song.id;
              return (
                <div
                  key={song.id}
                  onClick={() => {
                    if (isCurrent) {
                      onTogglePlay();
                    } else {
                      onSelectSong(song);
                    }
                  }}
                  className={`flex items-center justify-between p-4 transition-all cursor-pointer group hover:bg-emerald-50/50 ${
                    isCurrent ? 'bg-emerald-50/80 border-l-4 border-emerald-600' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative h-12 w-12 rounded-xl overflow-hidden shrink-0 bg-slate-100 shadow-sm">
                      <img
                        src={song.coverUrl}
                        alt={song.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity ${
                        isCurrent ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}>
                        {isCurrent && isPlaying ? (
                          <Pause className="h-5 w-5 text-white" />
                        ) : (
                          <Play className="h-5 w-5 text-white translate-x-0.5" />
                        )}
                      </div>
                    </div>

                    <div className="min-w-0">
                      <p className={`text-sm font-semibold truncate ${
                        isCurrent ? 'text-emerald-900 font-bold' : 'text-slate-900 group-hover:text-emerald-800'
                      }`}>
                        {song.title}
                      </p>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {song.artist} • <span className="text-emerald-700 font-medium">{song.genre}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 pl-4">
                    {isCurrent && (
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-ping" />
                        <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-700 hidden sm:inline">Playing</span>
                      </div>
                    )}
                    <span className="text-xs font-medium text-slate-400">
                      {song.duration}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect, useRef } from 'react';
import { Song, RepeatMode } from '@/types/music';
import { INITIAL_PLAYLIST } from '@/data/playlist';
import { Header } from '@/components/Header';
import { NowPlaying } from '@/components/NowPlaying';
import { PlaylistView } from '@/components/PlaylistView';

export default function App() {
  const [playlist, setPlaylist] = useState<Song[]>(INITIAL_PLAYLIST);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('off');
  const [activeGenre, setActiveGenre] = useState('All');

  const currentSong = playlist[currentIndex] || playlist[0];

  // Extract unique genres
  const genres = ['All', ...Array.from(new Set(INITIAL_PLAYLIST.map((s) => s.genre)))];

  // Filtered playlist for genre view if needed
  const displayedPlaylist = activeGenre === 'All' 
    ? playlist 
    : playlist.filter(s => s.genre === activeGenre);

  // Timer ref for fake progress bar
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Handle play/pause timer tick
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= currentSong.durationSeconds) {
            // Song ended -> trigger next logic
            handleNextSong();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentSong, repeatMode]);

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNextSong = () => {
    setProgress(0);
    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * playlist.length);
      setCurrentIndex(randomIndex);
    } else if (repeatMode === 'one') {
      // Keep same index, just replay
      setIsPlaying(true);
    } else {
      setCurrentIndex((prev) => (prev + 1) % playlist.length);
    }
  };

  const handlePrevSong = () => {
    setProgress(0);
    setCurrentIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
  };

  const handleSeek = (newTime: number) => {
    setProgress(newTime);
  };

  const handleSelectSong = (song: Song) => {
    const idx = playlist.findIndex((s) => s.id === song.id);
    if (idx !== -1) {
      setCurrentIndex(idx);
      setProgress(0);
      setIsPlaying(true);
    }
  };

  const handleAddSong = (newSong: Song) => {
    setPlaylist([newSong, ...playlist]);
  };

  const handleToggleRepeat = () => {
    if (repeatMode === 'off') setRepeatMode('all');
    else if (repeatMode === 'all') setRepeatMode('one');
    else setRepeatMode('off');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-slate-50 to-teal-50/50 text-slate-800 p-4 md:p-8 flex flex-col justify-between selection:bg-emerald-500 selection:text-white">
      <div className="max-w-6xl mx-auto w-full space-y-8 flex-1 pb-12">
        {/* Header */}
        <Header
          activeGenre={activeGenre}
          onSelectGenre={(genre) => {
            setActiveGenre(genre);
            if (genre !== 'All') {
              const firstMatch = playlist.find(s => s.genre === genre);
              if (firstMatch) handleSelectSong(firstMatch);
            }
          }}
          genres={genres}
        />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Now Playing Card */}
          <div className="lg:col-span-7">
            <NowPlaying
              currentSong={currentSong}
              isPlaying={isPlaying}
              onTogglePlay={handleTogglePlay}
              onNext={handleNextSong}
              onPrev={handlePrevSong}
              progress={progress}
              durationSeconds={currentSong.durationSeconds}
              onSeek={handleSeek}
              volume={volume}
              onVolumeChange={setVolume}
              isMuted={isMuted}
              onToggleMute={() => setIsMuted(!isMuted)}
              isShuffle={isShuffle}
              onToggleShuffle={() => setIsShuffle(!isShuffle)}
              repeatMode={repeatMode}
              onToggleRepeat={handleToggleRepeat}
            />
          </div>

          {/* Right Column: Playlist / Queue */}
          <div className="lg:col-span-5">
            <PlaylistView
              songs={displayedPlaylist}
              currentSong={currentSong}
              isPlaying={isPlaying}
              onSelectSong={handleSelectSong}
              onTogglePlay={handleTogglePlay}
              onAddSong={handleAddSong}
            />
          </div>
        </div>
      </div>

      {/* Footer Branding */}
      <footer className="max-w-6xl mx-auto w-full text-center py-4 border-t border-emerald-950/10 text-xs text-slate-400">
        AuraStream Music Player • Designed for High Fidelity Acoustic Immersion
      </footer>
    </div>
  );
}
```
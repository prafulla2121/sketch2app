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
  lyrics?: string[];
}

export type RepeatMode = 'off' | 'all' | 'one';
```

```tsx{path=src/data/playlist.ts}
import { Song } from '@/types/music';

export const INITIAL_PLAYLIST: Song[] = [
  {
    id: '1',
    title: 'Midnight in Tokyo',
    artist: 'Neon Hikari',
    album: 'Cybernetic Dreams',
    duration: '3:45',
    durationSeconds: 225,
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80',
    genre: 'Synthwave',
    lyrics: [
      'Neon lights reflections in the rain',
      'Electric whispers calling out my name',
      'Tokyo skyline fading in the glow',
      'Where we are headed, only shadows know...',
      '',
      'Midnight in Tokyo (midnight in Tokyo)',
      'Running through the digital storm',
      'Midnight in Tokyo (midnight in Tokyo)',
      'Keeping our humanity warm'
    ]
  },
  {
    id: '2',
    title: 'Velvet Coffee',
    artist: 'The Espresso Trio',
    album: 'Late Night Lounge',
    duration: '4:12',
    durationSeconds: 252,
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
    genre: 'Smooth Jazz',
    lyrics: [
      'Smooth jazz playing on the radio',
      'Outside the window, gentle snowflakes fall',
      'Sipping slowly on a bitter cup',
      'While the sleeping city starts to wake up...',
    ]
  },
  {
    id: '3',
    title: 'Starlight Odyssey',
    artist: 'Cosmic Voyager',
    album: 'Beyond the Stratosphere',
    duration: '5:30',
    durationSeconds: 330,
    coverUrl: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600&auto=format&fit=crop&q=80',
    genre: 'Ambient Space',
    lyrics: [
      'Floating past the rings of Saturn now',
      'Engine hums a quiet lullaby',
      'Looking back at fragile pale blue dot',
      'Wondering what we sought...',
    ]
  },
  {
    id: '4',
    title: 'Urban Jungle Groove',
    artist: 'Brass & Beats',
    album: 'Concrete Symphony',
    duration: '3:15',
    durationSeconds: 195,
    coverUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&auto=format&fit=crop&q=80',
    genre: 'Funk & Soul',
    lyrics: [
      'Step to the rhythm on the concrete floor',
      'Brass section hitting right down to your core',
      'Move your feet and let the worries drop',
      'This funky groove is never gonna stop!'
    ]
  },
  {
    id: '5',
    title: 'Ethereal Forest',
    artist: 'Sylvan Echoes',
    album: 'Green Whispers',
    duration: '4:40',
    durationSeconds: 280,
    coverUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format&fit=crop&q=80',
    genre: 'Acoustic / Folk',
    lyrics: [
      'Ancient trees protect the secret glade',
      'Sunlight filters softly through the shade',
      'Mossy carpet underneath our feet',
      'Nature singing songs so pure and sweet'
    ]
  }
];
```

```tsx{path=src/components/Header.tsx}
import { Sparkles, Radio, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeGenre: string;
  setActiveGenre: (g: string) => void;
  genres: string[];
}

export function Header({
  searchQuery,
  setSearchQuery,
  activeGenre,
  setActiveGenre,
  genres,
}: HeaderProps) {
  return (
    <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-amber-900/10">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-amber-500 to-rose-600 flex items-center justify-center text-white shadow-lg shadow-amber-500/20">
          <Radio className="h-6 w-6 animate-pulse" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 font-serif">
              Aura Beats
            </h1>
            <Badge variant="secondary" className="bg-amber-100 text-amber-800 border-amber-200 text-xs gap-1">
              <Sparkles className="h-3 w-3" /> Hi-Fi Audio
            </Badge>
          </div>
          <p className="text-sm text-slate-500">Your immersive web audio sanctuary</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search songs, artists..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-white/60 border-amber-900/10 focus-visible:ring-amber-500 rounded-xl"
          />
        </div>
        
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setActiveGenre(genre)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all whitespace-nowrap ${
                activeGenre === genre
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white/80 text-slate-600 hover:bg-amber-100/50 border border-amber-900/10'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/NowPlayingCard.tsx}
import { useState } from 'react';
import { Song, RepeatMode } from '@/types/music';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX, 
  Repeat, 
  Shuffle, 
  Heart, 
  ListMusic, 
  Mic2,
  Sparkles,
  Maximize2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent } from '@/components/ui/card';

interface NowPlayingCardProps {
  currentSong: Song;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  currentTime: number;
  duration: number;
  onSeek: (value: number) => void;
  volume: number;
  onVolumeChange: (val: number) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  repeatMode: RepeatMode;
  onToggleRepeat: () => void;
  isShuffle: boolean;
  onToggleShuffle: () => void;
  isLiked: boolean;
  onToggleLike: () => void;
}

export function NowPlayingCard({
  currentSong,
  isPlaying,
  onTogglePlay,
  onNext,
  onPrev,
  currentTime,
  duration,
  onSeek,
  volume,
  onVolumeChange,
  isMuted,
  onToggleMute,
  repeatMode,
  onToggleRepeat,
  isShuffle,
  onToggleShuffle,
  isLiked,
  onToggleLike,
}: NowPlayingCardProps) {
  const [activeTab, setActiveTab] = useState<'cover' | 'lyrics'>('cover');

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <Card className="border-amber-900/10 bg-white/80 backdrop-blur-xl shadow-xl rounded-3xl overflow-hidden flex flex-col h-full">
      <div className="p-6 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Now Playing
          </span>
        </div>
        <div className="flex items-center bg-slate-100/80 p-1 rounded-full border border-amber-900/5">
          <button
            onClick={() => setActiveTab('cover')}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-all ${
              activeTab === 'cover'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Artwork
          </button>
          <button
            onClick={() => setActiveTab('lyrics')}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-all flex items-center gap-1 ${
              activeTab === 'lyrics'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Mic2 className="h-3 w-3" /> Lyrics
          </button>
        </div>
      </div>

      <CardContent className="p-6 pt-2 flex-1 flex flex-col justify-between gap-6">
        {/* Visualizer / Cover / Lyrics Area */}
        <div className="relative aspect-square w-full max-w-[280px] mx-auto rounded-2xl overflow-hidden shadow-2xl group bg-slate-900">
          {activeTab === 'cover' ? (
            <>
              <img
                src={currentSong.coverUrl}
                alt={currentSong.title}
                className={`w-full h-full object-cover transition-transform duration-700 ${
                  isPlaying ? 'scale-105 animate-pulse' : 'scale-100'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
              
              {/* Vinyl record peek effect */}
              <div className={`absolute -right-12 bottom-4 w-36 h-36 rounded-full bg-black/90 border-4 border-slate-800 flex items-center justify-center transition-all duration-500 shadow-2xl ${
                isPlaying ? 'rotate-180 scale-100' : 'rotate-0 scale-95 opacity-80'
              }`} style={{ transitionProperty: 'transform, opacity' }}>
                <div className="w-12 h-12 rounded-full bg-amber-500 border-2 border-white flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-black" />
                </div>
              </div>

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="text-xs bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 font-medium">
                  {currentSong.genre}
                </span>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={onToggleLike}
                  className={`h-8 w-8 rounded-full bg-black/40 backdrop-blur-md hover:bg-black/60 ${
                    isLiked ? 'text-rose-500' : 'text-white'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                </Button>
              </div>
            </>
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-950 p-6 flex flex-col justify-center text-center overflow-y-auto">
              <div className="space-y-3">
                {currentSong.lyrics && currentSong.lyrics.length > 0 ? (
                  currentSong.lyrics.map((line, idx) => (
                    <p
                      key={idx}
                      className={`text-sm transition-all duration-300 ${
                        idx === 1 || idx === 2
                          ? 'text-amber-300 font-medium scale-105'
                          : 'text-slate-400'
                      }`}
                    >
                      {line || '• • •'}
                    </p>
                  ))
                ) : (
                  <p className="text-slate-500 italic text-sm">
                    Instrumental track. No lyrics available.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Song Info & Like button */}
        <div className="flex items-center justify-between">
          <div className="space-y-1 pr-2 overflow-hidden">
            <h2 className="text-lg font-bold text-slate-900 truncate font-serif">
              {currentSong.title}
            </h2>
            <p className="text-sm font-medium text-slate-500 truncate">
              {currentSong.artist} • <span className="text-slate-400">{currentSong.album}</span>
            </p>
          </div>
          {activeTab === 'cover' && (
            <Button
              size="icon"
              variant="outline"
              onClick={onToggleLike}
              className={`h-10 w-10 rounded-full border-amber-900/10 shrink-0 ${
                isLiked ? 'bg-rose-50 border-rose-200 text-rose-500' : 'text-slate-600 hover:bg-amber-50'
              }`}
            >
              <Heart className={`h-5 w-5 ${isLiked ? 'fill-current' : ''}`} />
            </Button>
          )}
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div 
            className="relative h-2 w-full bg-slate-200 rounded-full cursor-pointer group"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const clickX = e.clientX - rect.left;
              const width = rect.width;
              const percentage = clickX / width;
              onSeek(percentage * duration);
            }}
          >
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full transition-all"
              style={{ width: `${progressPercent}%` }}
            />
            <div 
              className="absolute top-1/2 -translate-y-1/2 h-4 w-4 bg-white border-2 border-rose-500 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ left: `calc(${progressPercent}% - 8px)` }}
            />
          </div>
          <div className="flex justify-between text-xs font-medium text-slate-500">
            <span>{formatTime(currentTime)}</span>
            <span>{currentSong.duration}</span>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center justify-between pt-1">
          <Button
            size="icon"
            variant="ghost"
            onClick={onToggleShuffle}
            className={`h-9 w-9 rounded-full ${
              isShuffle ? 'text-amber-600 bg-amber-50' : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            <Shuffle className="h-4 w-4" />
          </Button>

          <Button
            size="icon"
            variant="ghost"
            onClick={onPrev}
            className="h-10 w-10 rounded-full text-slate-700 hover:bg-amber-50 hover:text-amber-700"
          >
            <SkipBack className="h-5 w-5 fill-current" />
          </Button>

          <Button
            size="icon"
            onClick={onTogglePlay}
            className="h-14 w-14 rounded-full bg-gradient-to-br from-amber-500 to-rose-600 text-white shadow-lg shadow-amber-500/30 hover:shadow-xl hover:scale-105 transition-all"
          >
            {isPlaying ? (
              <Pause className="h-6 w-6 fill-current" />
            ) : (
              <Play className="h-6 w-6 fill-current ml-0.5" />
            )}
          </Button>

          <Button
            size="icon"
            variant="ghost"
            onClick={onNext}
            className="h-10 w-10 rounded-full text-slate-700 hover:bg-amber-50 hover:text-amber-700"
          >
            <SkipForward className="h-5 w-5 fill-current" />
          </Button>

          <Button
            size="icon"
            variant="ghost"
            onClick={onToggleRepeat}
            className={`h-9 w-9 rounded-full relative ${
              repeatMode !== 'off' ? 'text-amber-600 bg-amber-50' : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            <Repeat className="h-4 w-4" />
            {repeatMode === 'one' && (
              <span className="absolute -top-1 -right-1 text-[10px] font-bold bg-amber-600 text-white h-4 w-4 rounded-full flex items-center justify-center">
                1
              </span>
            )}
          </Button>
        </div>

        {/* Volume Bar */}
        <div className="flex items-center gap-3 pt-2 border-t border-amber-900/5">
          <button onClick={onToggleMute} className="text-slate-400 hover:text-slate-700">
            {isMuted || volume === 0 ? (
              <VolumeX className="h-4 w-4 text-rose-500" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
          <Slider
            value={[isMuted ? 0 : volume]}
            max={100}
            step={1}
            onValueChange={(vals) => onVolumeChange(vals[0])}
            className="cursor-pointer"
          />
          <span className="text-xs font-medium text-slate-400 w-8 text-right">
            {isMuted ? '0%' : `${volume}%`}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/components/PlaylistView.tsx}
import { useState } from 'react';
import { Song } from '@/types/music';
import { Play, Pause, Plus, Music, Sparkles, Clock, Trash2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface PlaylistViewProps {
  playlist: Song[];
  currentSong: Song;
  isPlaying: boolean;
  onSelectSong: (song: Song) => void;
  onTogglePlay: () => void;
  searchQuery: string;
  activeGenre: string;
  onAddCustomSong: (song: Song) => void;
  onRemoveSong: (id: string) => void;
}

export function PlaylistView({
  playlist,
  currentSong,
  isPlaying,
  onSelectSong,
  onTogglePlay,
  searchQuery,
  activeGenre,
  onAddCustomSong,
  onRemoveSong,
}: PlaylistViewProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [album, setAlbum] = useState('');
  const [genre, setGenre] = useState('Pop');
  const [coverUrl, setCoverUrl] = useState('');

  const filteredPlaylist = playlist.filter((song) => {
    const matchesSearch =
      song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.album.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = activeGenre === 'All' || song.genre === activeGenre;
    return matchesSearch && matchesGenre;
  });

  const handleAddSong = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !artist) return;

    const defaultImages = [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
    ];

    const newSong: Song = {
      id: Date.now().toString(),
      title,
      artist,
      album: album || 'Single Release',
      duration: '3:30',
      durationSeconds: 210,
      coverUrl: coverUrl || defaultImages[Math.floor(Math.random() * defaultImages.length)],
      genre,
      lyrics: ['Custom imported track', 'Enjoy the immersive music player experience!'],
    };

    onAddCustomSong(newSong);
    setTitle('');
    setArtist('');
    setAlbum('');
    setCoverUrl('');
    setIsDialogOpen(false);
  };

  return (
    <Card className="border-amber-900/10 bg-white/80 backdrop-blur-xl shadow-xl rounded-3xl overflow-hidden flex flex-col h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-amber-900/5">
        <div>
          <CardTitle className="text-xl font-serif font-bold text-slate-900 flex items-center gap-2">
            <Music className="h-5 w-5 text-amber-600" /> Queue & Playlist
          </CardTitle>
          <p className="text-xs text-slate-500 mt-0.5">
            {filteredPlaylist.length} tracks available in library
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="bg-amber-600 hover:bg-amber-700 text-white rounded-xl gap-1 shadow-md shadow-amber-600/20">
              <Plus className="h-4 w-4" /> Add Track
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md rounded-3xl bg-white/95 backdrop-blur-xl border-amber-900/10">
            <DialogHeader>
              <DialogTitle className="font-serif text-xl">Add New Track</DialogTitle>
              <DialogDescription>
                Add custom music to your local session queue.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleAddSong} className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label htmlFor="title">Song Title</Label>
                <Input
                  id="title"
                  placeholder="e.g. Electric Summer"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="rounded-xl border-amber-900/10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="artist">Artist</Label>
                <Input
                  id="artist"
                  placeholder="e.g. Luna Wave"
                  value={artist}
                  onChange={(e) => setArtist(e.target.value)}
                  required
                  className="rounded-xl border-amber-900/10"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="album">Album</Label>
                  <Input
                    id="album"
                    placeholder="e.g. Horizons"
                    value={album}
                    onChange={(e) => setAlbum(e.target.value)}
                    className="rounded-xl border-amber-900/10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="genre">Genre</Label>
                  <Select value={genre} onValueChange={setGenre}>
                    <SelectTrigger className="rounded-xl border-amber-900/10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Synthwave">Synthwave</SelectItem>
                      <SelectItem value="Smooth Jazz">Smooth Jazz</SelectItem>
                      <SelectItem value="Ambient Space">Ambient Space</SelectItem>
                      <SelectItem value="Funk & Soul">Funk & Soul</SelectItem>
                      <SelectItem value="Acoustic / Folk">Acoustic / Folk</SelectItem>
                      <SelectItem value="Pop">Pop</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="coverUrl">Cover Image URL (Optional)</Label>
                <Input
                  id="coverUrl"
                  placeholder="https://images.unsplash.com/..."
                  value={coverUrl}
                  onChange={(e) => setCoverUrl(e.target.value)}
                  className="rounded-xl border-amber-900/10"
                />
              </div>
              <DialogFooter className="pt-4">
                <Button type="submit" className="w-full bg-gradient-to-r from-amber-500 to-rose-600 text-white rounded-xl shadow-lg">
                  Add to Playlist
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>

      <CardContent className="p-0 flex-1 overflow-y-auto max-h-[500px]">
        {filteredPlaylist.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center justify-center space-y-3">
            <div className="h-12 w-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
              <Music className="h-6 w-6" />
            </div>
            <p className="text-slate-700 font-medium">No tracks found</p>
            <p className="text-xs text-slate-400">Try adjusting your search or genre filter.</p>
          </div>
        ) : (
          <div className="divide-y divide-amber-900/5">
            {filteredPlaylist.map((song, index) => {
              const isCurrent = currentSong.id === song.id;
              return (
                <div
                  key={song.id}
                  onClick={() => onSelectSong(song)}
                  className={`group flex items-center justify-between p-4 transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-amber-50/80 border-l-4 border-amber-500'
                      : 'hover:bg-amber-50/30'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="relative h-12 w-12 rounded-xl overflow-hidden shrink-0 bg-slate-100 shadow-sm">
                      <img
                        src={song.coverUrl}
                        alt={song.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div
                        className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity ${
                          isCurrent ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        {isCurrent && isPlaying ? (
                          <span className="flex items-end gap-0.5 h-4">
                            <span className="w-1 bg-white animate-bounce h-full rounded-full" />
                            <span className="w-1 bg-white animate-bounce h-2/3 rounded-full delay-75" />
                            <span className="w-1 bg-white animate-bounce h-4/5 rounded-full delay-150" />
                          </span>
                        ) : (
                          <Play className="h-4 w-4 text-white fill-current" />
                        )}
                      </div>
                    </div>

                    <div className="min-w-0">
                      <h4
                        className={`text-sm font-semibold truncate ${
                          isCurrent ? 'text-amber-900 font-bold' : 'text-slate-900'
                        }`}
                      >
                        {song.title}
                      </h4>
                      <p className="text-xs text-slate-500 truncate">{song.artist}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-medium hidden sm:inline-block">
                      {song.genre}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 w-12 justify-end">
                      <Clock className="h-3 w-3" />
                      <span>{song.duration}</span>
                    </div>
                    {playlist.length > 1 && (
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemoveSong(song.id);
                        }}
                        className="h-8 w-8 rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
```

```tsx{path=src/components/AudioVisualizer.tsx}
import { useEffect, useState } from 'react';

interface AudioVisualizerProps {
  isPlaying: boolean;
}

export function AudioVisualizer({ isPlaying }: AudioVisualizerProps) {
  const bars = 24;
  const [heights, setHeights] = useState<number[]>(Array(bars).fill(20));

  useEffect(() => {
    if (!isPlaying) {
      setHeights(Array(bars).fill(10));
      return;
    }

    const interval = setInterval(() => {
      setHeights(
        Array.from({ length: bars }, () => Math.floor(Math.random() * 85) + 15)
      );
    }, 150);

    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="flex items-end justify-center gap-1 h-12 px-4 py-2 bg-slate-900/5 rounded-2xl border border-amber-900/5">
      {heights.map((h, i) => (
        <div
          key={i}
          className="w-1.5 bg-gradient-to-t from-amber-500 to-rose-500 rounded-full transition-all duration-150"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect, useRef } from 'react';
import { Song, RepeatMode } from '@/types/music';
import { INITIAL_PLAYLIST } from '@/data/playlist';
import { Header } from '@/components/Header';
import { NowPlayingCard } from '@/components/NowPlayingCard';
import { PlaylistView } from '@/components/PlaylistView';
import { AudioVisualizer } from '@/components/AudioVisualizer';
import { Sparkles, Radio, Heart } from 'lucide-react';
import { Toaster, toast } from 'sonner';

export default function App() {
  const [playlist, setPlaylist] = useState<Song[]>(INITIAL_PLAYLIST);
  const [currentSong, setCurrentSong] = useState<Song>(INITIAL_PLAYLIST[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [volume, setVolume] = useState<number>(80);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('off');
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [likedSongs, setLikedSongs] = useState<Record<string, boolean>>({
    '1': true,
  });

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeGenre, setActiveGenre] = useState<string>('All');

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Genres list derived from playlist
  const genres = ['All', ...Array.from(new Set(playlist.map((s) => s.genre)))];

  // Fake Progress Bar timer simulation
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= currentSong.durationSeconds) {
            // Song ended logic
            handleSongEnd();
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

  const handleSongEnd = () => {
    if (repeatMode === 'one') {
      setCurrentTime(0);
      setIsPlaying(true);
      return;
    }

    handleNext();
  };

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
    toast(isPlaying ? 'Playback paused' : `Now playing: ${currentSong.title}`, {
      description: currentSong.artist,
      duration: 2000,
    });
  };

  const handleSelectSong = (song: Song) => {
    setCurrentSong(song);
    setCurrentTime(0);
    setIsPlaying(true);
    toast(`Playing track`, {
      description: `${song.title} by ${song.artist}`,
      duration: 2000,
    });
  };

  const handleNext = () => {
    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * playlist.length);
      const randomSong = playlist[randomIndex];
      setCurrentSong(randomSong);
      setCurrentTime(0);
      setIsPlaying(true);
      return;
    }

    const currentIndex = playlist.findIndex((s) => s.id === currentSong.id);
    let nextIndex = currentIndex + 1;
    if (nextIndex >= playlist.length) {
      if (repeatMode === 'all') {
        nextIndex = 0;
      } else {
        setIsPlaying(false);
        setCurrentTime(0);
        return;
      }
    }
    const nextSong = playlist[nextIndex];
    setCurrentSong(nextSong);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    if (currentTime > 3) {
      setCurrentTime(0);
      return;
    }
    const currentIndex = playlist.findIndex((s) => s.id === currentSong.id);
    let prevIndex = currentIndex - 1;
    if (prevIndex < 0) {
      prevIndex = playlist.length - 1;
    }
    const prevSong = playlist[prevIndex];
    setCurrentSong(prevSong);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleSeek = (value: number) => {
    setCurrentTime(value);
  };

  const handleToggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleToggleRepeat = () => {
    const modes: RepeatMode[] = ['off', 'all', 'one'];
    const nextMode = modes[(modes.indexOf(repeatMode) + 1) % modes.length];
    setRepeatMode(nextMode);
    toast(`Repeat mode: ${nextMode.toUpperCase()}`, { duration: 1500 });
  };

  const handleToggleShuffle = () => {
    setIsShuffle(!isShuffle);
    toast(`Shuffle ${!isShuffle ? 'Enabled' : 'Disabled'}`, { duration: 1500 });
  };

  const handleToggleLike = () => {
    const isCurrentlyLiked = !!likedSongs[currentSong.id];
    setLikedSongs({
      ...likedSongs,
      [currentSong.id]: !isCurrentlyLiked,
    });
    toast(!isCurrentlyLiked ? 'Added to Liked Songs' : 'Removed from Liked Songs', {
      duration: 1500,
    });
  };

  const handleAddCustomSong = (song: Song) => {
    setPlaylist([song, ...playlist]);
    toast('Track added successfully!', {
      description: `${song.title} added to your library.`,
    });
  };

  const handleRemoveSong = (id: string) => {
    const updated = playlist.filter((s) => s.id !== id);
    setPlaylist(updated);
    if (currentSong.id === id && updated.length > 0) {
      setCurrentSong(updated[0]);
      setCurrentTime(0);
    }
    toast('Track removed from queue');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/60 via-orange-50/30 to-rose-50/40 text-slate-800 p-4 md:p-8 flex flex-col justify-between selection:bg-amber-200">
      <Toaster position="bottom-right" richColors />

      <div className="max-w-7xl mx-auto w-full space-y-8 flex-1 flex flex-col">
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeGenre={activeGenre}
          setActiveGenre={setActiveGenre}
          genres={genres}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start flex-1">
          {/* Left Column: Now Playing Card (Fixed / Sticky impression) */}
          <div className="lg:col-span-5 h-full">
            <NowPlayingCard
              currentSong={currentSong}
              isPlaying={isPlaying}
              onTogglePlay={handleTogglePlay}
              onNext={handleNext}
              onPrev={handlePrev}
              currentTime={currentTime}
              duration={currentSong.durationSeconds}
              onSeek={handleSeek}
              volume={volume}
              onVolumeChange={setVolume}
              isMuted={isMuted}
              onToggleMute={handleToggleMute}
              repeatMode={repeatMode}
              onToggleRepeat={handleToggleRepeat}
              isShuffle={isShuffle}
              onToggleShuffle={handleToggleShuffle}
              isLiked={!!likedSongs[currentSong.id]}
              onToggleLike={handleToggleLike}
            />
          </div>

          {/* Right Column: Playlist & Visualizer */}
          <div className="lg:col-span-7 flex flex-col gap-6 h-full">
            <AudioVisualizer isPlaying={isPlaying} />
            <div className="flex-1">
              <PlaylistView
                playlist={playlist}
                currentSong={currentSong}
                isPlaying={isPlaying}
                onSelectSong={handleSelectSong}
                onTogglePlay={handleTogglePlay}
                searchQuery={searchQuery}
                activeGenre={activeGenre}
                onAddCustomSong={handleAddCustomSong}
                onRemoveSong={handleRemoveSong}
              />
            </div>
          </div>
        </div>
      </div>

      <footer className="max-w-7xl mx-auto w-full pt-8 mt-12 border-t border-amber-900/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p>© 2025 Aura Beats Audio Experience. Crafted with React & Tailwind.</p>
        <div className="flex items-center gap-4">
          <span className="hover:text-slate-600 cursor-pointer">Privacy</span>
          <span className="hover:text-slate-600 cursor-pointer">Terms</span>
          <span className="hover:text-slate-600 cursor-pointer">Support</span>
        </div>
      </footer>
    </div>
  );
}
```
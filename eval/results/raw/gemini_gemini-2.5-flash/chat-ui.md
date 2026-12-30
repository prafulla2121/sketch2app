```tsx{path=src/types.ts}
export interface User {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away';
  role: string;
}

export interface Reaction {
  emoji: string;
  count: number;
  users: string[]; // user ids
}

export interface Message {
  id: string;
  channelId: string;
  sender: User;
  content: string;
  timestamp: string;
  attachments?: {
    type: 'image' | 'file';
    url: string;
    name: string;
  }[];
  reactions: Reaction[];
}

export interface Channel {
  id: string;
  name: string;
  description: string;
  type: 'public' | 'private' | 'direct';
  unreadCount?: number;
  category: 'Channels' | 'Direct Messages';
  icon?: string;
}
```

```tsx{path=src/data/mockData.ts}
import { User, Channel, Message } from '../types';

export const currentUser: User = {
  id: 'u-me',
  name: 'Alex Rivera',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  status: 'online',
  role: 'Product Lead'
};

export const mockUsers: Record<string, User> = {
  'u-me': currentUser,
  'u-1': {
    id: 'u-1',
    name: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    status: 'online',
    role: 'Senior Designer'
  },
  'u-2': {
    id: 'u-2',
    name: 'Marcus Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    status: 'away',
    role: 'Backend Engineer'
  },
  'u-3': {
    id: 'u-3',
    name: 'Sarah Jenkins',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
    status: 'online',
    role: 'Frontend Dev'
  }
};

export const initialChannels: Channel[] = [
  { id: 'c-1', name: 'general', description: 'Company-wide announcements and work-based matters', type: 'public', category: 'Channels', unreadCount: 2 },
  { id: 'c-2', name: 'design-system', description: 'UI components, Figma tokens, and accessibility reviews', type: 'public', category: 'Channels' },
  { id: 'c-3', name: 'engineering-sync', description: 'Technical discussions, code reviews, and architecture', type: 'public', category: 'Channels', unreadCount: 5 },
  { id: 'c-4', name: 'random', description: 'Non-work banter and water cooler chat', type: 'public', category: 'Channels' },
  { id: 'dm-1', name: 'Elena Rostova', description: 'Direct message', type: 'direct', category: 'Direct Messages', unreadCount: 1 },
  { id: 'dm-2', name: 'Marcus Chen', description: 'Direct message', type: 'direct', category: 'Direct Messages' }
];

export const initialMessages: Record<string, Message[]> = {
  'c-1': [
    {
      id: 'm-101',
      channelId: 'c-1',
      sender: mockUsers['u-2'],
      content: 'Hey everyone! Welcome to the new workspace hub. We are migrating our internal chat here starting today.',
      timestamp: 'Yesterday at 9:41 AM',
      reactions: [{ emoji: '🚀', count: 4, users: ['u-1', 'u-3', 'u-me'] }]
    },
    {
      id: 'm-102',
      channelId: 'c-1',
      sender: mockUsers['u-1'],
      content: 'The theme customization looks super sleek. Great job setting this up, Alex!',
      timestamp: 'Yesterday at 10:15 AM',
      reactions: [{ emoji: '❤️', count: 2, users: ['u-me', 'u-2'] }]
    },
    {
      id: 'm-103',
      channelId: 'c-1',
      sender: mockUsers['u-3'],
      content: 'Quick heads up: the deployment pipeline for staging is fully operational now.',
      timestamp: 'Today at 8:30 AM',
      attachments: [
        { type: 'file', url: '#', name: 'release-notes-v2.4.pdf' }
      ],
      reactions: [{ emoji: '🔥', count: 3, users: ['u-1', 'u-2', 'u-me'] }]
    }
  ],
  'c-2': [
    {
      id: 'm-201',
      channelId: 'c-2',
      sender: mockUsers['u-1'],
      content: 'I uploaded the revised color tokens for our Emerald palette. Check out the new card hover states.',
      timestamp: 'Today at 11:00 AM',
      attachments: [
        { type: 'image', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80', name: 'emerald-tokens.png' }
      ],
      reactions: [{ emoji: '✨', count: 5, users: ['u-me', 'u-2', 'u-3'] }]
    }
  ],
  'c-3': [
    {
      id: 'm-301',
      channelId: 'c-3',
      sender: mockUsers['u-2'],
      content: 'API latency dropped by 42% after implementing Redis caching for the channel messages route.',
      timestamp: 'Today at 1:15 PM',
      reactions: [{ emoji: '⚡', count: 3, users: ['u-1', 'u-3', 'u-me'] }]
    }
  ],
  'c-4': [
    {
      id: 'm-401',
      channelId: 'c-4',
      sender: mockUsers['u-3'],
      content: 'Coffee or tea anyone? Putting on a fresh brew right now ☕',
      timestamp: 'Today at 2:00 PM',
      reactions: [{ emoji: '☕', count: 4, users: ['u-1', 'u-2', 'u-me'] }]
    }
  ],
  'dm-1': [
    {
      id: 'dm-101',
      channelId: 'dm-1',
      sender: mockUsers['u-1'],
      content: 'Hey Alex, do you have 5 minutes to review the onboarding wireframes?',
      timestamp: 'Today at 10:30 AM',
      reactions: []
    }
  ],
  'dm-2': [
    {
      id: 'dm-201',
      channelId: 'dm-2',
      sender: mockUsers['u-2'],
      content: 'Let me know when you push the PR, I can review right away.',
      timestamp: 'Yesterday at 4:20 PM',
      reactions: [{ emoji: '👍', count: 1, users: ['u-me'] }]
    }
  ]
};
```

```tsx{path=src/components/Sidebar.tsx}
import React, { useState } from 'react';
import { Channel, User } from '../types';
import { 
  Hash, 
  Lock, 
  Plus, 
  MessageSquare, 
  Settings, 
  Sparkles, 
  ChevronDown, 
  Search,
  LogOut,
  Bell
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface SidebarProps {
  channels: Channel[];
  activeChannel: Channel;
  onSelectChannel: (channel: Channel) => void;
  currentUser: User;
  onAddChannel: (channel: Channel) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  channels,
  activeChannel,
  onSelectChannel,
  currentUser,
  onAddChannel,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isNewChannelOpen, setIsNewChannelOpen] = useState(false);
  const [newChannelName, setNewChannelName] = useState('');
  const [newChannelDesc, setNewChannelDesc] = useState('');
  const [newChannelType, setNewChannelType] = useState<'public' | 'private'>('public');

  const filteredChannels = channels.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const publicChannels = filteredChannels.filter(c => c.category === 'Channels');
  const directMessages = filteredChannels.filter(c => c.category === 'Direct Messages');

  const handleCreateChannel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChannelName.trim()) return;

    const formattedName = newChannelName.trim().toLowerCase().replace(/\s+/g, '-');
    const newChan: Channel = {
      id: `c-${Date.now()}`,
      name: formattedName,
      description: newChannelDesc || 'New discussion channel',
      type: newChannelType,
      category: 'Channels'
    };

    onAddChannel(newChan);
    onSelectChannel(newChan);
    setNewChannelName('');
    setNewChannelDesc('');
    setIsNewChannelOpen(false);
  };

  return (
    <aside className="w-72 bg-emerald-950 text-emerald-100 flex flex-col h-full border-r border-emerald-900/50 select-none">
      {/* Workspace Header */}
      <div className="p-4 border-b border-emerald-900/60 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-900/50">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-semibold text-sm tracking-tight text-white flex items-center gap-1">
              Verdant Hub
              <ChevronDown className="h-3.5 w-3.5 text-emerald-400" />
            </h1>
            <span className="text-xs text-emerald-400/80 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Pro Tier Workspace
            </span>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-emerald-300 hover:text-white hover:bg-emerald-900/60">
          <Bell className="h-4 w-4" />
        </Button>
      </div>

      {/* Quick Search */}
      <div className="p-3">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-emerald-400/60" />
          <Input 
            placeholder="Search channels..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-emerald-900/40 border-emerald-800 text-emerald-100 placeholder:text-emerald-400/50 text-xs h-9 focus-visible:ring-emerald-500 focus-visible:border-emerald-500 rounded-lg"
          />
        </div>
      </div>

      {/* Channel & DM List */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-6 scrollbar-thin scrollbar-thumb-emerald-900">
        {/* Channels Section */}
        <div>
          <div className="flex items-center justify-between px-2 mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400/70">
              Channels
            </span>
            <Dialog open={isNewChannelOpen} onOpenChange={setIsNewChannelOpen}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="h-5 w-5 text-emerald-300 hover:text-white hover:bg-emerald-950">
                  <Plus className="h-3.5 w-3.5" />
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-emerald-950 border-emerald-900 text-emerald-100">
                <DialogHeader>
                  <DialogTitle className="text-white">Create a channel</DialogTitle>
                  <DialogDescription className="text-emerald-400/70">
                    Channels are where your team communicates. They are best organized around a topic.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreateChannel} className="space-y-4 py-2">
                  <div className="space-y-2">
                    <Label htmlFor="channel-name" className="text-emerald-200">Channel name</Label>
                    <div className="relative">
                      <Hash className="absolute left-3 top-3 h-4 w-4 text-emerald-400/60" />
                      <Input 
                        id="channel-name"
                        placeholder="e.g. marketing-plan" 
                        value={newChannelName}
                        onChange={(e) => setNewChannelName(e.target.value)}
                        className="pl-9 bg-emerald-900/50 border-emerald-800 text-white placeholder:text-emerald-500/50"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="channel-desc" className="text-emerald-200">Description (optional)</Label>
                    <Input 
                      id="channel-desc"
                      placeholder="What is this channel about?" 
                      value={newChannelDesc}
                      onChange={(e) => setNewChannelDesc(e.target.value)}
                      className="bg-emerald-900/50 border-emerald-800 text-white placeholder:text-emerald-500/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-emerald-200">Privacy</Label>
                    <RadioGroup 
                      value={newChannelType} 
                      onValueChange={(v) => setNewChannelType(v as 'public' | 'private')}
                      className="flex gap-4 pt-1"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="public" id="r1" className="border-emerald-700 text-emerald-500" />
                        <Label htmlFor="r1" className="text-sm font-normal text-emerald-300">Public</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="private" id="r2" className="border-emerald-700 text-emerald-500" />
                        <Label htmlFor="r2" className="text-sm font-normal text-emerald-300">Private</Label>
                      </div>
                    </RadioGroup>
                  </div>
                  <DialogFooter className="pt-4">
                    <Button type="button" variant="outline" onClick={() => setIsNewChannelOpen(false)} className="border-emerald-800 text-emerald-300 hover:bg-emerald-900 hover:text-white">
                      Cancel
                    </Button>
                    <Button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white">
                      Create Channel
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="space-y-0.5">
            {publicChannels.map((channel) => {
              const isActive = activeChannel.id === channel.id;
              return (
                <button
                  key={channel.id}
                  onClick={() => onSelectChannel(channel)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors group ${
                    isActive 
                      ? 'bg-emerald-800 text-white shadow-sm' 
                      : 'text-emerald-300/80 hover:bg-emerald-900/50 hover:text-emerald-100'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    {channel.type === 'private' ? (
                      <Lock className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-emerald-300' : 'text-emerald-400/60'}`} />
                    ) : (
                      <Hash className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-emerald-300' : 'text-emerald-400/60'}`} />
                    )}
                    <span className="truncate">{channel.name}</span>
                  </div>
                  {channel.unreadCount && channel.unreadCount > 0 && (
                    <span className="bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full shrink-0">
                      {channel.unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Direct Messages Section */}
        <div>
          <div className="flex items-center justify-between px-2 mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400/70">
              Direct Messages
            </span>
          </div>

          <div className="space-y-0.5">
            {directMessages.map((dm) => {
              const isActive = activeChannel.id === dm.id;
              return (
                <button
                  key={dm.id}
                  onClick={() => onSelectChannel(dm)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors group ${
                    isActive 
                      ? 'bg-emerald-800 text-white shadow-sm' 
                      : 'text-emerald-300/80 hover:bg-emerald-900/50 hover:text-emerald-100'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <div className="relative shrink-0">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 absolute bottom-0 right-0 ring-2 ring-emerald-950" />
                      <div className="h-5 w-5 rounded-full bg-emerald-700 flex items-center justify-center text-[10px] font-bold text-white">
                        {dm.name.charAt(0)}
                      </div>
                    </div>
                    <span className="truncate">{dm.name}</span>
                  </div>
                  {dm.unreadCount && dm.unreadCount > 0 && (
                    <span className="bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full shrink-0">
                      {dm.unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* User Profile Footer */}
      <div className="p-3 border-t border-emerald-900/60 bg-emerald-950/80 flex items-center justify-between">
        <div className="flex items-center gap-2.5 truncate">
          <div className="relative shrink-0">
            <Avatar className="h-9 w-9 border border-emerald-700">
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback className="bg-emerald-800 text-white text-xs">AR</AvatarFallback>
            </Avatar>
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-emerald-950" />
          </div>
          <div className="truncate">
            <p className="text-xs font-semibold text-white truncate">{currentUser.name}</p>
            <p className="text-[10px] text-emerald-400/70 truncate">{currentUser.role}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-emerald-300 hover:text-white hover:bg-emerald-900">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </aside>
  );
};
```

```tsx{path=src/components/ChatHeader.tsx}
import React from 'react';
import { Channel } from '../types';
import { Hash, Lock, Users, Phone, Video, Info, Star, Search } from 'lucide-react';
import { Button } from "@/components/ui/button";

interface ChatHeaderProps {
  channel: Channel;
  memberCount: number;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ channel, memberCount }) => {
  return (
    <header className="h-16 px-6 border-b border-emerald-100 bg-white/80 backdrop-blur-md flex items-center justify-between shrink-0 shadow-xs z-10">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center justify-center font-bold">
          {channel.type === 'private' ? (
            <Lock className="h-5 w-5" />
          ) : channel.type === 'direct' ? (
            <span className="text-base">{channel.name.charAt(0)}</span>
          ) : (
            <Hash className="h-5 w-5" />
          )}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-bold text-slate-800 tracking-tight text-base">
              {channel.type === 'public' || channel.type === 'private' ? `#${channel.name}` : channel.name}
            </h2>
            <Button variant="ghost" size="icon" className="h-5 w-5 text-slate-400 hover:text-amber-500">
              <Star className="h-3.5 w-3.5" />
            </Button>
          </div>
          <p className="text-xs text-slate-500 truncate max-w-md">
            {channel.description}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        {channel.type !== 'direct' && (
          <div className="flex items-center gap-1 mr-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">
            <Users className="h-3.5 w-3.5 text-emerald-600" />
            <span>{memberCount} members</span>
          </div>
        )}

        <Button variant="outline" size="icon" className="h-9 w-9 text-slate-600 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 rounded-lg">
          <Phone className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" className="h-9 w-9 text-slate-600 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 rounded-lg">
          <Video className="h-4 w-4" />
        </Button>
        <div className="h-4 w-[1px] bg-slate-200 mx-1" />
        <Button variant="outline" size="icon" className="h-9 w-9 text-slate-600 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 rounded-lg">
          <Info className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
};
```

```tsx{path=src/components/MessageThread.tsx}
import React, { useRef, useEffect } from 'react';
import { Message, User } from '../types';
import { 
  Smile, 
  Reply, 
  MoreHorizontal, 
  FileText, 
  Download, 
  Sparkles,
  CheckCheck
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface MessageThreadProps {
  messages: Message[];
  currentUser: User;
  onAddReaction: (messageId: string, emoji: string) => void;
}

export const MessageThread: React.FC<MessageThreadProps> = ({
  messages,
  currentUser,
  onAddReaction,
}) => {
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const quickEmojis = ['👍', '❤️', '🚀', '🔥', '👀'];

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 bg-slate-50/50 scrollbar-thin scrollbar-thumb-slate-200">
      {/* Channel Start Banner */}
      <div className="max-w-xl mx-auto text-center py-6 px-4 rounded-2xl bg-gradient-to-b from-emerald-50/80 to-teal-50/40 border border-emerald-100 shadow-xs mb-8">
        <div className="h-12 w-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto mb-3 shadow-md shadow-emerald-600/20">
          <Sparkles className="h-6 w-6" />
        </div>
        <h3 className="font-bold text-slate-800 text-lg mb-1">Welcome to this channel!</h3>
        <p className="text-xs text-slate-600 leading-relaxed max-w-md mx-auto">
          This is the start of your conversation. Messages are secure, real-time, and backed up locally in your workspace session.
        </p>
      </div>

      {messages.length === 0 ? (
        <div className="text-center py-12 text-slate-400 text-sm">
          No messages here yet. Be the first to start the conversation!
        </div>
      ) : (
        messages.map((msg, idx) => {
          const isMe = msg.sender.id === currentUser.id;
          const showAvatar = idx === 0 || messages[idx - 1].sender.id !== msg.sender.id;

          return (
            <div 
              key={msg.id} 
              className={`flex items-start gap-3.5 group relative ${showAvatar ? 'mt-4' : 'mt-1'}`}
            >
              {showAvatar ? (
                <Avatar className="h-10 w-10 shrink-0 border border-slate-200 shadow-xs">
                  <AvatarImage src={msg.sender.avatar} alt={msg.sender.name} />
                  <AvatarFallback className="bg-emerald-700 text-white text-xs">
                    {msg.sender.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              ) : (
                <div className="w-10 shrink-0" />
              )}

              <div className="flex-1 min-w-0">
                {showAvatar && (
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-sm text-slate-800 tracking-tight">
                      {msg.sender.name}
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                      {msg.sender.role}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {msg.timestamp}
                    </span>
                  </div>
                )}

                {/* Message Bubble */}
                <div className={`text-sm text-slate-700 leading-relaxed rounded-2xl p-3.5 inline-block max-w-2xl shadow-xs border ${
                  isMe 
                    ? 'bg-emerald-600 text-white border-emerald-600 rounded-tl-xs' 
                    : 'bg-white text-slate-800 border-slate-200/80 rounded-tl-xs'
                }`}>
                  <p className="whitespace-pre-wrap break-words">{msg.content}</p>

                  {/* Attachments if any */}
                  {msg.attachments && msg.attachments.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {msg.attachments.map((att, i) => (
                        att.type === 'image' ? (
                          <div key={i} className="rounded-xl overflow-hidden border border-emerald-500/30 max-w-sm">
                            <img src={att.url} alt={att.name} className="w-full h-auto object-cover max-h-60" />
                          </div>
                        ) : (
                          <div key={i} className={`flex items-center justify-between p-3 rounded-xl border ${isMe ? 'bg-emerald-700/55 border-emerald-500/40 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`}>
                            <div className="flex items-center gap-2.5">
                              <FileText className="h-5 w-5 text-emerald-500 shrink-0" />
                              <div className="truncate">
                                <p className="text-xs font-semibold truncate">{att.name}</p>
                                <span className="text-[10px] opacity-70">PDF Document • 2.4 MB</span>
                              </div>
                            </div>
                            <Button variant="ghost" size="icon" className={`h-8 w-8 ${isMe ? 'text-white hover:bg-emerald-600' : 'text-slate-600 hover:bg-slate-200'}`}>
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        )
                      ))}
                    </div>
                  )}
                </div>

                {/* Reactions */}
                {msg.reactions && msg.reactions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {msg.reactions.map((react, rIdx) => {
                      const hasReacted = react.users.includes(currentUser.id);
                      return (
                        <button
                          key={rIdx}
                          onClick={() => onAddReaction(msg.id, react.emoji)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${
                            hasReacted 
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-700 shadow-2xs' 
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <span>{react.emoji}</span>
                          <span className="font-bold text-[11px]">{react.count}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Hover Actions Toolbar */}
              <div className="absolute right-4 -top-3 hidden group-hover:flex items-center gap-1 bg-white border border-slate-200 shadow-md rounded-xl p-1 z-10">
                {quickEmojis.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => onAddReaction(msg.id, emoji)}
                    className="h-7 w-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-sm transition-transform hover:scale-125"
                  >
                    {emoji}
                  </button>
                ))}
                <div className="h-4 w-[1px] bg-slate-200 mx-0.5" />
                <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg">
                  <Reply className="h-3.5 w-3.5" />
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg">
                  <MoreHorizontal className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          );
        })
      )}
      <div ref={scrollEndRef} />
    </div>
  );
};
```

```tsx{path=src/components/MessageComposer.tsx}
import React, { useState } from 'react';
import { 
  Plus, 
  Smile, 
  Send, 
  Paperclip, 
  AtSign, 
  Bold, 
  Italic, 
  List, 
  Code,
  Image as ImageIcon
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface MessageComposerProps {
  channelName: string;
  onSendMessage: (content: string, attachment?: { type: 'image' | 'file'; url: string; name: string }) => void;
}

export const MessageComposer: React.FC<MessageComposerProps> = ({
  channelName,
  onSendMessage,
}) => {
  const [content, setContent] = useState('');
  const [showAttachmentModal, setShowAttachmentModal] = useState(false);

  const handleSend = () => {
    if (!content.trim()) return;
    onSendMessage(content);
    setContent('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const simulateAttachImage = () => {
    onSendMessage('Check out this snapshot from today\'s build review:', {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80',
      name: 'analytics-dashboard-v2.png'
    });
  };

  return (
    <div className="p-4 bg-white border-t border-slate-200 shrink-0">
      <div className="max-w-4xl mx-auto rounded-2xl border border-slate-200 shadow-sm bg-slate-50/50 focus-within:bg-white focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/10 transition-all">
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Message #${channelName}... (Press Enter to send)`}
          className="w-full resize-none border-0 bg-transparent px-4 pt-3.5 pb-2 text-slate-800 placeholder:text-slate-400 focus-visible:ring-0 focus-visible:outline-none min-h-[50px] max-h-36 text-sm"
          rows={1}
        />

        {/* Toolbar & Actions */}
        <div className="flex items-center justify-between px-3 pb-3 pt-1 border-t border-slate-100">
          <div className="flex items-center gap-1 text-slate-500">
            <Button 
              type="button" 
              variant="ghost" 
              size="icon" 
              onClick={simulateAttachImage}
              className="h-8 w-8 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg"
              title="Attach Image"
            >
              <Plus className="h-4 w-4" />
            </Button>
            <Button 
              type="button" 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg hidden sm:flex"
              title="Attach File"
            >
              <Paperclip className="h-4 w-4" />
            </Button>
            <div className="h-4 w-[1px] bg-slate-200 mx-1 hidden sm:block" />
            <Button type="button" variant="ghost" size="icon" className="h-8 w-8 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg hidden sm:flex">
              <Bold className="h-4 w-4" />
            </Button>
            <Button type="button" variant="ghost" size="icon" className="h-8 w-8 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg hidden sm:flex">
              <Italic className="h-4 w-4" />
            </Button>
            <Button type="button" variant="ghost" size="icon" className="h-8 w-8 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg hidden sm:flex">
              <Code className="h-4 w-4" />
            </Button>
            <Button type="button" variant="ghost" size="icon" className="h-8 w-8 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg">
              <AtSign className="h-4 w-4" />
            </Button>
            <Button type="button" variant="ghost" size="icon" className="h-8 w-8 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg">
              <Smile className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-400 hidden md:inline">
              <strong>Shift + Return</strong> for new line
            </span>
            <Button 
              onClick={handleSend}
              disabled={!content.trim()}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-4 h-9 rounded-xl shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
            >
              <span>Send</span>
              <Send className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState } from 'react';
import { Channel, Message } from './types';
import { initialChannels, initialMessages, currentUser } from './data/mockData';
import { Sidebar } from './components/Sidebar';
import { ChatHeader } from './components/ChatHeader';
import { MessageThread } from './components/MessageThread';
import { MessageComposer } from './components/MessageComposer';

export function App() {
  const [channels, setChannels] = useState<Channel[]>(initialChannels);
  const [activeChannel, setActiveChannel] = useState<Channel>(initialChannels[0]);
  const [messagesMap, setMessagesMap] = useState<Record<string, Message[]>>(initialMessages);

  const currentMessages = messagesMap[activeChannel.id] || [];

  const handleSelectChannel = (channel: Channel) => {
    setActiveChannel(channel);
    // Clear unread badge on selection
    setChannels(prev => prev.map(c => c.id === channel.id ? { ...c, unreadCount: 0 } : c));
  };

  const handleAddChannel = (newChannel: Channel) => {
    setChannels(prev => [...prev, newChannel]);
    setMessagesMap(prev => ({ ...prev, [newChannel.id]: [] }));
  };

  const handleSendMessage = (content: string, attachment?: { type: 'image' | 'file'; url: string; name: string }) => {
    const newMessage: Message = {
      id: `m-${Date.now()}`,
      channelId: activeChannel.id,
      sender: currentUser,
      content,
      timestamp: 'Just now',
      attachments: attachment ? [attachment] : undefined,
      reactions: []
    };

    setMessagesMap(prev => ({
      ...prev,
      [activeChannel.id]: [...(prev[activeChannel.id] || []), newMessage]
    }));
  };

  const handleAddReaction = (messageId: string, emoji: string) => {
    setMessagesMap(prev => {
      const channelMessages = prev[activeChannel.id] || [];
      const updated = channelMessages.map(msg => {
        if (msg.id !== messageId) return msg;

        const existingReactionIndex = msg.reactions.findIndex(r => r.emoji === emoji);
        let newReactions = [...msg.reactions];

        if (existingReactionIndex > -1) {
          const r = newReactions[existingReactionIndex];
          const hasUser = r.users.includes(currentUser.id);
          
          if (hasUser) {
            // Remove user reaction
            const updatedUsers = r.users.filter(id => id !== currentUser.id);
            if (updatedUsers.length === 0) {
              newReactions.splice(existingReactionIndex, 1);
            } else {
              newReactions[existingReactionIndex] = {
                ...r,
                count: r.count - 1,
                users: updatedUsers
              };
            }
          } else {
            // Add user reaction
            newReactions[existingReactionIndex] = {
              ...r,
              count: r.count + 1,
              users: [...r.users, currentUser.id]
            };
          }
        } else {
          // New reaction emoji
          newReactions.push({
            emoji,
            count: 1,
            users: [currentUser.id]
          });
        }

        return { ...msg, reactions: newReactions };
      });

      return {
        ...prev,
        [activeChannel.id]: updated
      };
    });
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-100 font-sans antialiased text-slate-900">
      {/* Sidebar Channel List */}
      <Sidebar 
        channels={channels}
        activeChannel={activeChannel}
        onSelectChannel={handleSelectChannel}
        currentUser={currentUser}
        onAddChannel={handleAddChannel}
      />

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col h-full min-w-0 bg-white">
        <ChatHeader 
          channel={activeChannel} 
          memberCount={12} 
        />
        <MessageThread 
          messages={currentMessages}
          currentUser={currentUser}
          onAddReaction={handleAddReaction}
        />
        <MessageComposer 
          channelName={activeChannel.name}
          onSendMessage={handleSendMessage}
        />
      </main>
    </div>
  );
}

export default App;
```
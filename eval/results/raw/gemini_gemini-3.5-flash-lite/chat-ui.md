```tsx{path=src/types.ts}
export interface Message {
  id: string;
  sender: {
    name: string;
    avatar: string;
    isOnline: boolean;
  };
  content: string;
  timestamp: string;
  reactions: { emoji: string; count: number; users: string[] }[];
  attachments?: { type: 'image' | 'file'; url: string; name: string }[];
}

export interface Channel {
  id: string;
  name: string;
  description: string;
  type: 'public' | 'private' | 'direct';
  unreadCount: number;
  category: 'Favorites' | 'Channels' | 'Direct Messages';
  icon?: string;
}

export interface UserStatus {
  status: 'online' | 'away' | 'busy' | 'offline';
  customStatus?: string;
}
```
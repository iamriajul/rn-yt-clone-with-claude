export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  channelId: string;
  channelName: string;
  channelAvatar: string;
  views: string;
  timestamp: string;
  duration: string;
  isLive?: boolean;
  isShort?: boolean;
  verified?: boolean;
  description?: string;
  likes?: number;
  dislikes?: number;
  commentCount?: number;
}

export interface Channel {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  banner?: string;
  subscriberCount: string;
  videoCount: number;
  description: string;
  verified: boolean;
  joinDate: string;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  text: string;
  likes: number;
  timestamp: string;
  replies?: Comment[];
  isCreator?: boolean;
  isPinned?: boolean;
  isHearted?: boolean;
}

export interface Playlist {
  id: string;
  title: string;
  thumbnail: string;
  videoCount: number;
  visibility: 'public' | 'private' | 'unlisted';
  lastUpdated: string;
  channelName: string;
  totalDuration?: string;
}

export interface SearchResult {
  id: string;
  type: 'video' | 'channel' | 'playlist' | 'short';
  data: Video | Channel | Playlist;
}

export interface Category {
  id: string;
  name: string;
  active?: boolean;
}
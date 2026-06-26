export interface User {
  id: string;
  email: string;
  username: string;
  password: string;
  profileImage?: string;
  bio?: string;
  verified: boolean;
  isPremium: boolean;
  premiumTier?: 'basic' | 'pro' | 'elite';
  premiumExpires?: Date;
  walletBalance: number;
  bankAccount?: string;
  paypalEmail?: string;
  createdAt: Date;
  updatedAt: Date;
  followers: number;
  following: number;
}

export interface Creator {
  id: string;
  userId: string;
  monthlyEarnings: number;
  totalEarnings: number;
  contentCount: number;
  avgViewsPerContent: number;
  engagement: number;
  tier?: 'starter' | 'growth' | 'elite' | 'platinum';
  discountCodes?: string[];
  localBusiness?: boolean;
  businessName?: string;
  businessCategory?: string;
}

export interface Video {
  id: string;
  userId: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  views: number;
  likes: number;
  comments: number;
  duration: number;
  resolution: '1080p' | '4k' | '8k';
  tags: string[];
  category: string;
  createdAt: Date;
  updatedAt: Date;
  isMonetized: boolean;
  earnings: number;
}

export interface Music {
  id: string;
  userId: string;
  title: string;
  artist: string;
  genreId: string;
  audioUrl: string;
  duration: number;
  plays: number;
  likes: number;
  createdAt: Date;
  updatedAt: Date;
  useCount: number;
  royaltyRate: number;
  earnings: number;
  isOriginal: boolean;
  aiGenerated: boolean;
}

export interface Stream {
  id: string;
  userId: string;
  title: string;
  streamKey: string;
  streamUrl: string;
  isLive: boolean;
  startTime?: Date;
  endTime?: Date;
  viewers: number;
  category: string;
  giftsReceived: number;
  earnings: number;
  aiAutoFix?: boolean;
}

export interface BettingPick {
  id: string;
  creatorId: string;
  sportId: string;
  matchId: string;
  prediction: string;
  odds: number;
  confidence: number;
  status: 'pending' | 'won' | 'lost' | 'push';
  createdAt: Date;
  isPremium: boolean;
  accuracy?: number;
}

export interface Subscription {
  id: string;
  userId: string;
  type: 'monthly' | 'yearly';
  tier: 'basic' | 'pro' | 'elite';
  status: 'active' | 'cancelled' | 'expired';
  startDate: Date;
  endDate: Date;
  autoRenew: boolean;
  price: number;
  stripeSubscriptionId?: string;
}

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  type: 'subscription' | 'purchase' | 'payout';
  status: 'pending' | 'completed' | 'failed';
  method: 'stripe' | 'paypal' | 'apple_pay';
  stripeId?: string;
  paypalId?: string;
  createdAt: Date;
  completedAt?: Date;
  metadata?: Record<string, any>;
}

export interface SystemHealth {
  id: string;
  timestamp: Date;
  cpuUsage: number;
  memoryUsage: number;
  diskUsage: number;
  activeUsers: number;
  requestsPerSecond: number;
  errorRate: number;
  avgResponseTime: number;
  bugs: Bug[];
}

export interface Bug {
  id: string;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'open' | 'assigned' | 'in_progress' | 'fixed';
  detectedAt: Date;
  fixedAt?: Date;
  affectedUsers: number;
}

export interface ArtistProfile {
  id: string;
  userId: string;
  genre: string;
  bio: string;
  followers: number;
  monthlyListeners: number;
  totalStreams: number;
  spotifyUrl?: string;
  socialLinks?: Record<string, string>;
  premiumBeat?: boolean;
}

export interface VaultItem {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: 'document' | 'tool' | 'knowledge' | 'template';
  vaultLevel: 1 | 2 | 3 | 4 | 5;
  keyRequired: boolean;
  fileUrl?: string;
  createdAt: Date;
  accessCount: number;
  value: number;
}

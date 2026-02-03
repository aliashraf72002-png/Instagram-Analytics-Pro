
export interface InstagramProfile {
  username: string;
  fullName: string;
  bio: string;
  followers: number;
  following: number;
  postsCount: number;
  isVerified: boolean;
  profilePicUrl: string;
}

export interface EngagementMetrics {
  avgLikes: number;
  avgComments: number;
  engagementRate: number;
  bestPostUrl: string;
}

export interface PostData {
  id: string;
  likes: number;
  comments: number;
  timestamp: string;
  imageUrl: string;
  type: 'IMAGE' | 'VIDEO' | 'CAROUSEL';
}

export interface AnalyticsData {
  profile: InstagramProfile;
  metrics: EngagementMetrics;
  recentPosts: PostData[];
  historicalEngagement: Array<{ date: string; rate: number }>;
}

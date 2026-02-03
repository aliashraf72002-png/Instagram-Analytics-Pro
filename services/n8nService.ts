
import { AnalyticsData } from '../types';

const N8N_WEBHOOK_URL = 'https://n8n-webhook-placeholder.com/webhook/instagram-analytics';

export async function fetchInstagramData(username: string): Promise<AnalyticsData> {
  // In a real app, we would call the actual webhook.
  // For this demonstration, we'll simulate a 2-second network call and return mock data.
  
  console.log(`Sending request to n8n for user: ${username}`);
  
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Mock Data Response
  return {
    profile: {
      username: username,
      fullName: username.split('_').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' '),
      bio: "Tech enthusiast & Content Creator. Exploring the digital frontier one post at a time. 🚀",
      followers: 125400,
      following: 842,
      postsCount: 342,
      isVerified: true,
      profilePicUrl: `https://picsum.photos/seed/${username}/200/200`
    },
    metrics: {
      avgLikes: 4250,
      avgComments: 128,
      engagementRate: 3.48,
      bestPostUrl: `https://picsum.photos/seed/${username}1/800/800`
    },
    recentPosts: Array.from({ length: 6 }).map((_, i) => ({
      id: `post_${i}`,
      likes: Math.floor(Math.random() * 5000) + 1000,
      comments: Math.floor(Math.random() * 200) + 20,
      timestamp: new Date(Date.now() - i * 86400000).toISOString(),
      imageUrl: `https://picsum.photos/seed/${username}${i}/400/400`,
      type: 'IMAGE'
    })),
    historicalEngagement: [
      { date: 'Mon', rate: 3.1 },
      { date: 'Tue', rate: 3.4 },
      { date: 'Wed', rate: 3.2 },
      { date: 'Thu', rate: 3.8 },
      { date: 'Fri', rate: 4.1 },
      { date: 'Sat', rate: 3.7 },
      { date: 'Sun', rate: 3.5 },
    ]
  };
}

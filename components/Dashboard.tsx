
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area 
} from 'recharts';
import { 
  LayoutDashboard, 
  Settings, 
  HelpCircle, 
  LogOut, 
  Users, 
  Image as ImageIcon, 
  MessageCircle, 
  TrendingUp, 
  Search,
  Bell,
  Mail,
  ChevronRight,
  Plus,
  ArrowUpRight,
  MoreVertical,
  Calendar,
  Layers,
  CheckCircle2
} from 'lucide-react';
import { AnalyticsData } from '../types';

interface DashboardProps {
  data: AnalyticsData;
  onBack: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ data, onBack }) => {
  const { profile, metrics, recentPosts, historicalEngagement } = data;

  const SidebarItem = ({ icon: Icon, label, active = false }: { icon: any, label: string, active?: boolean }) => (
    <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-green-600 text-white shadow-lg shadow-green-200' 
        : 'text-green-800 hover:bg-green-50'
    }`}>
      <Icon size={20} />
      <span className="font-medium text-sm">{label}</span>
      {label === 'Tasks' && (
        <span className="ml-auto text-[10px] bg-green-950 text-white px-1.5 py-0.5 rounded-full">12+</span>
      )}
    </button>
  );

  return (
    <div className="flex-1 flex overflow-hidden p-6 bg-[#F8FAF9]">
      {/* Sidebar */}
      <aside className="w-64 flex flex-col h-full bg-white rounded-[32px] border border-gray-100 p-6 shadow-sm overflow-hidden">
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="w-8 h-8 bg-green-600 rounded-xl flex items-center justify-center text-white">
            <TrendingUp size={18} />
          </div>
          <span className="font-bold text-xl text-green-950">Donezo</span>
        </div>

        <div className="space-y-1 mb-12">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 px-2">Menu</p>
          <SidebarItem icon={LayoutDashboard} label="Dashboard" active />
          <SidebarItem icon={CheckCircle2} label="Tasks" />
          <SidebarItem icon={Calendar} label="Calendar" />
          <SidebarItem icon={TrendingUp} label="Analytics" />
          <SidebarItem icon={Users} label="Team" />
        </div>

        <div className="space-y-1 mb-auto">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 px-2">General</p>
          <SidebarItem icon={Settings} label="Settings" />
          <SidebarItem icon={HelpCircle} label="Help" />
          <SidebarItem icon={LogOut} label="Logout" />
        </div>

        <div className="mt-8 relative overflow-hidden bg-green-950 rounded-2xl p-4 group cursor-pointer">
          <div className="relative z-10 space-y-3">
            <div className="w-8 h-8 bg-white/20 rounded-lg backdrop-blur-md flex items-center justify-center">
              <ImageIcon size={16} className="text-white" />
            </div>
            <p className="text-white text-xs font-bold leading-tight">Download our Mobile App</p>
            <p className="text-gray-400 text-[10px]">Get easy in another way</p>
            <button className="w-full bg-green-600 hover:bg-green-500 text-white text-[10px] font-bold py-2 rounded-lg transition-colors">
              Download
            </button>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col ml-6 overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search analytics..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-100 transition-all text-sm"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-mono text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded border border-gray-200">
              ⌘F
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-3 bg-white border border-gray-100 rounded-full text-gray-500 hover:bg-green-50 transition-colors">
              <Mail size={20} />
            </button>
            <button className="p-3 bg-white border border-gray-100 rounded-full text-gray-500 hover:bg-green-50 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-green-600 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="text-right">
                <p className="text-sm font-bold text-green-950">{profile.fullName}</p>
                <p className="text-[10px] text-gray-500 lowercase">@{profile.username}</p>
              </div>
              <img src={profile.profilePicUrl} alt="Avatar" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
            </div>
          </div>
        </header>

        {/* Dashboard Content Grid */}
        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-green-950 mb-1">Dashboard</h2>
              <p className="text-xs text-gray-500">Track engagement, followers, and content performance effortlessly.</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-5 py-2.5 bg-green-950 text-white rounded-full text-xs font-bold hover:bg-green-900 transition-colors">
                <Plus size={16} /> Add Report
              </button>
              <button className="px-5 py-2.5 bg-white border border-gray-200 text-green-950 rounded-full text-xs font-bold hover:bg-green-50 transition-colors">
                Import Data
              </button>
            </div>
          </div>

          {/* Stats Cards Row */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <div className="bg-green-800 rounded-3xl p-6 text-white relative overflow-hidden group">
              <div className="flex justify-between items-start mb-4">
                <p className="text-xs font-medium text-green-100/80">Total Followers</p>
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <ArrowUpRight size={16} />
                </div>
              </div>
              <p className="text-4xl font-bold mb-4">{(profile.followers / 1000).toFixed(1)}k</p>
              <div className="flex items-center gap-2 bg-white/10 w-fit px-2 py-1 rounded-md">
                <TrendingUp size={12} className="text-green-300" />
                <span className="text-[10px] font-bold">+12% from last month</span>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl translate-x-1/4 -translate-y-1/4"></div>
            </div>

            <div className="bg-white border border-gray-100 rounded-3xl p-6 relative group hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <p className="text-xs font-medium text-gray-400">Posts</p>
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-green-950">
                  <ImageIcon size={16} />
                </div>
              </div>
              <p className="text-4xl font-bold text-green-950 mb-4">{profile.postsCount}</p>
              <div className="flex items-center gap-2 bg-green-50 w-fit px-2 py-1 rounded-md">
                <TrendingUp size={12} className="text-green-600" />
                <span className="text-[10px] font-bold text-green-600">+5 from last month</span>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-3xl p-6 relative group hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <p className="text-xs font-medium text-gray-400">Avg Engagement</p>
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-green-950">
                  <TrendingUp size={16} />
                </div>
              </div>
              <p className="text-4xl font-bold text-green-950 mb-4">{metrics.engagementRate}%</p>
              <div className="flex items-center gap-2 bg-green-50 w-fit px-2 py-1 rounded-md">
                <TrendingUp size={12} className="text-green-600" />
                <span className="text-[10px] font-bold text-green-600">+2% from last month</span>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-3xl p-6 relative group hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <p className="text-xs font-medium text-gray-400">Total Following</p>
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-green-950">
                  <Users size={16} />
                </div>
              </div>
              <p className="text-4xl font-bold text-green-950 mb-4">{profile.following}</p>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Active Status</p>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-12 gap-6 mb-8">
            <div className="col-span-7 bg-white border border-gray-100 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-green-950">Engagement Trends</h3>
                <div className="flex gap-2">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                      <div className={`w-8 rounded-full transition-all duration-500 ${
                        day === 'W' ? 'bg-green-900 h-24' : 'bg-green-200/50 h-16'
                      }`}></div>
                      <span className="text-[10px] font-bold text-gray-400">{day}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="h-[180px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={historicalEngagement}>
                    <defs>
                      <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22C55E" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#9ca3af'}} dy={10} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} 
                      itemStyle={{ color: '#166534', fontWeight: 'bold' }}
                    />
                    <Area type="monotone" dataKey="rate" stroke="#22C55E" fillOpacity={1} fill="url(#colorRate)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="col-span-5 bg-white border border-gray-100 rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-green-950 mb-2">Weekly Goal</h3>
                <p className="text-xs text-gray-400 mb-6">Engagement target for this week.</p>
                <div className="relative flex justify-center py-4">
                  <svg className="w-40 h-40 transform -rotate-90">
                    <circle cx="80" cy="80" r="70" fill="transparent" stroke="#F1F5F9" strokeWidth="12" />
                    <circle cx="80" cy="80" r="70" fill="transparent" stroke="#14532D" strokeWidth="12" strokeDasharray="440" strokeDashoffset={440 - (440 * 0.41)} strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center transform rotate-0">
                    <span className="text-3xl font-bold text-green-950">41%</span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase">Growth Reach</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Reached</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-900"></div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Target</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-gray-200"></div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Pending</span>
                </div>
              </div>
            </div>
          </div>

          {/* Content Performance Section */}
          <div className="grid grid-cols-12 gap-6 mb-8">
            <div className="col-span-7 bg-white border border-gray-100 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-green-950">Recent Post Performance</h3>
                <button className="text-xs font-bold text-green-600 flex items-center gap-1">
                  View All <ChevronRight size={14} />
                </button>
              </div>
              <div className="space-y-4">
                {recentPosts.map((post, i) => (
                  <div key={post.id} className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/50 hover:bg-green-50/30 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <img src={post.imageUrl} className="w-12 h-12 rounded-xl object-cover" alt="Post" />
                      <div>
                        <p className="text-sm font-bold text-green-950">Post ID: {post.id.slice(-4)}</p>
                        <p className="text-[10px] text-gray-400">{new Date(post.timestamp).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <p className="text-sm font-bold text-green-950">{post.likes}</p>
                        <p className="text-[10px] text-gray-400">Likes</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-bold text-green-950">{post.comments}</p>
                        <p className="text-[10px] text-gray-400">Comments</p>
                      </div>
                      <div className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-[10px] font-bold">
                        Excellent
                      </div>
                      <MoreVertical size={16} className="text-gray-300 group-hover:text-green-600" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-5 space-y-6">
              <div className="bg-green-950 rounded-3xl p-6 text-white h-[180px] relative overflow-hidden flex flex-col justify-between">
                <div className="flex justify-between items-start relative z-10">
                  <p className="text-xs font-bold tracking-widest uppercase text-gray-400">Time Tracker</p>
                  <MoreVertical size={16} className="text-gray-400" />
                </div>
                <div className="relative z-10">
                  <p className="text-4xl font-mono tracking-wider font-medium mb-4">01:24:08</p>
                  <div className="flex gap-3">
                    <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                      <LayoutDashboard size={18} />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-red-500/80 hover:bg-red-500 flex items-center justify-center transition-colors">
                      <LogOut size={18} className="rotate-90" />
                    </button>
                  </div>
                </div>
                {/* Visual wave decoration */}
                <div className="absolute bottom-0 right-0 w-full h-full opacity-30 pointer-events-none">
                  <svg viewBox="0 0 200 100" className="w-full h-full">
                    <path d="M0 80 Q 50 20 100 80 T 200 80" fill="none" stroke="#22C55E" strokeWidth="2" />
                    <path d="M0 90 Q 50 30 100 90 T 200 90" fill="none" stroke="#22C55E" strokeWidth="2" />
                  </svg>
                </div>
              </div>

              <div className="bg-white border border-gray-100 rounded-3xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-green-950">Bio Overview</h3>
                  <button className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded">EDIT</button>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed mb-4">
                  {profile.bio}
                </p>
                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-2xl">
                  <CheckCircle2 size={16} className="text-green-600" />
                  <span className="text-[10px] font-bold text-green-950">Verified Profile (Official)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Back Button for Demo */}
      <button 
        onClick={onBack}
        className="fixed top-8 right-8 z-50 p-3 bg-white shadow-xl rounded-full text-green-600 hover:scale-110 active:scale-95 transition-all"
      >
        <LogOut size={20} />
      </button>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #E5E7EB;
          border-radius: 20px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #22C55E;
        }
      `}</style>
    </div>
  );
};

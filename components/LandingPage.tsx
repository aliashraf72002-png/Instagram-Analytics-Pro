
import React, { useState } from 'react';
import { Search, Loader2, ArrowRight } from 'lucide-react';
import { fetchInstagramData } from '../services/n8nService';
import { AnalyticsData } from '../types';

interface LandingPageProps {
  onDataReceived: (data: AnalyticsData) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onDataReceived }) => {
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    setIsLoading(true);
    setError('');
    
    try {
      const data = await fetchInstagramData(username.trim());
      onDataReceived(data);
    } catch (err) {
      setError('Failed to fetch analytics. Please check the username and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-2xl w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="space-y-4">
          <div className="inline-block p-3 bg-green-100 rounded-2xl mb-2">
            <Search className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight text-green-900">
            Instagram <span className="text-green-600">Analytics</span>
          </h1>
          <p className="text-lg text-green-700 max-w-lg mx-auto leading-relaxed">
            Enter any public Instagram username to get comprehensive engagement metrics, content performance, and profile growth insights.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="relative group max-w-md mx-auto">
          <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-green-300 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
          <div className="relative flex items-center bg-white rounded-full shadow-lg border border-green-100 overflow-hidden">
            <span className="pl-6 text-green-400 font-medium">@</span>
            <input
              type="text"
              placeholder="username"
              value={username}
              onChange={(e) => setUsername(e.target.value.toLowerCase())}
              disabled={isLoading}
              className="flex-1 py-4 px-2 outline-none text-green-900 placeholder-green-300 bg-transparent text-lg font-medium"
            />
            <button
              type="submit"
              disabled={isLoading || !username.trim()}
              className="m-2 p-3 bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white rounded-full transition-all duration-200 flex items-center justify-center min-w-[3.5rem]"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <ArrowRight className="w-5 h-5" />
              )}
            </button>
          </div>
        </form>

        {error && (
          <p className="text-red-500 text-sm font-medium animate-in fade-in zoom-in duration-300">
            {error}
          </p>
        )}

        <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {[
            { title: 'Smart Insights', desc: 'Detailed engagement analysis' },
            { title: 'n8n Workflow', desc: 'Secure automated scraping' },
            { title: 'Rich Visuals', desc: 'Interactive charts and maps' },
          ].map((item, i) => (
            <div key={i} className="p-4 bg-white/50 backdrop-blur-sm border border-green-50/50 rounded-xl">
              <h3 className="text-green-800 font-bold mb-1">{item.title}</h3>
              <p className="text-green-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

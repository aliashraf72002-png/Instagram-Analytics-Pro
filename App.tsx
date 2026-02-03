
import React, { useState } from 'react';
import { DotShaderBackground } from './components/ui/DotShaderBackground';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { AnalyticsData } from './types';

const App: React.FC = () => {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUsernameSubmit = (data: AnalyticsData) => {
    setAnalyticsData(data);
  };

  const handleReset = () => {
    setAnalyticsData(null);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-hidden bg-white text-green-950">
      <DotShaderBackground />
      
      {!analyticsData ? (
        <LandingPage onDataReceived={handleUsernameSubmit} />
      ) : (
        <Dashboard data={analyticsData} onBack={handleReset} />
      )}

      {/* Footer Branding */}
      <footer className="fixed bottom-4 left-0 right-0 text-center text-green-800 text-xs opacity-50 pointer-events-none">
        Instagram Analytics Pro v1.2 • Powered by n8n
      </footer>
    </div>
  );
};

export default App;

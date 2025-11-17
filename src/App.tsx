import { useState } from 'react';
import Hero from './components/Hero';
import PresaleWidget from './components/PresaleWidget';
import Features from './components/Features';
import Tokenomics from './components/Tokenomics';
import Roadmap from './components/Roadmap';
import Footer from './components/Footer';
import TeamManager from './components/TeamManager';
import { WalletProvider } from './contexts/WalletContext';
import { Settings } from 'lucide-react';

function App() {
  const [showAdmin, setShowAdmin] = useState(false);

  if (showAdmin) {
    return (
      <div className="min-h-screen bg-slate-900">
        <div className="fixed top-4 right-4 z-50">
          <button
            onClick={() => setShowAdmin(false)}
            className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors border border-slate-700"
          >
            Back to Site
          </button>
        </div>
        <TeamManager />
      </div>
    );
  }

  return (
    <WalletProvider>
      <div className="min-h-screen bg-slate-900">
        <div className="fixed bottom-4 right-4 z-50">
          <button
            onClick={() => setShowAdmin(true)}
            className="bg-slate-800 hover:bg-slate-700 text-white p-3 rounded-full shadow-lg transition-all transform hover:scale-110 border border-slate-700"
            title="Team Management"
          >
            <Settings className="w-6 h-6" />
          </button>
        </div>
        <Hero />
        <PresaleWidget />
        <Features />
        <Tokenomics />
        <Roadmap />
        <Footer />
      </div>
    </WalletProvider>
  );
}

export default App;

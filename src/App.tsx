import { useState } from 'react';
import { Upload, Music, Download, CheckCircle, Info } from 'lucide-react';
import AudioConverter from './components/AudioConverter';
import InfoSection from './components/InfoSection';

function App() {
  const [activeTab, setActiveTab] = useState<'converter' | 'info'>('converter');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-xl shadow-lg">
              <Music className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-800">Audio Format Converter</h1>
              <p className="text-slate-600 text-sm mt-1">Convert any audio format instantly</p>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('converter')}
              className={`px-6 py-3 font-medium transition-all relative ${
                activeTab === 'converter'
                  ? 'text-blue-600'
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              <div className="flex items-center gap-2">
                <Upload className="w-4 h-4" />
                Converter
              </div>
              {activeTab === 'converter' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 animate-slideIn" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('info')}
              className={`px-6 py-3 font-medium transition-all relative ${
                activeTab === 'info'
                  ? 'text-blue-600'
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4" />
                About & Benefits
              </div>
              {activeTab === 'info' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 animate-slideIn" />
              )}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-fadeIn">
          {activeTab === 'converter' ? <AudioConverter /> : <InfoSection />}
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-slate-600 text-sm">
            <p>Fast, secure, and reliable audio conversion powered by cloud technology</p>
            <p className="mt-2 text-slate-500">© 2025 Audio Format Converter. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

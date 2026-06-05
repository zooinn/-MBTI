import React, { useState, useEffect } from 'react';
import { MBTI } from './types';
import Dashboard from './components/Dashboard';
import Report from './components/Report';
import ChatBot from './components/ChatBot';
import Diary from './components/Diary';
import { Compass, User, Sparkles, Bell, HelpCircle, ArrowRight } from 'lucide-react';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<'dashboard' | 'report' | 'chatbot' | 'diary'>('dashboard');
  const [selectedMbti, setSelectedMbti] = useState<MBTI>('ENTJ');
  const [showConfig, setShowConfig] = useState(false);

  // Link Google Material Icons to document head for fully correct icon styling matches
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div className="min-h-screen bg-saju-bg text-saju-text font-sans digital-parchment flex flex-col selection:bg-saju-secondary-container selection:text-saju-secondary-heavy">
      {/* Top Application Bar */}
      <header className="fixed top-0 w-full z-40 bg-saju-bright/80 backdrop-blur-xl border-b border-saju-primary/5 flex justify-between items-center px-6 h-16 shadow-sm">
        <div className="flex items-center gap-3">
          {/* User MBTI Switcher click area */}
          <div 
            onClick={() => setShowConfig(!showConfig)}
            className="w-9 h-9 rounded-full bg-saju-primary flex items-center justify-center overflow-hidden border border-saju-secondary-container/20 cursor-pointer shadow-sm relative group"
            title="MBTI 성향 변경"
          >
            <img 
              alt="User profile" 
              className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
              referrerPolicy="no-referrer"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzeD1NbDVtbcw8eM8e4Ez0skELUZxfu-HIChFDLgwNlT1mTSFm5UJDoCU6im0k02OArNiyWxCKp-2lykXGJyFZ2UgR8CJFQGU3PdMxyicqDToj0nE91k71-GucwFwQaxOeQv7VBNOmjEAHFXQybHHE0Z02o11b5MNmVWNb304BQC6GUbbBEEKMGu5p8DWGmUCWoZKNiN2zgCwiL5kjPoO0b78e-MOvBEgYtBRd-pFiJPiRL7XAMRFUTZiqQlaiVAcU-z_npNI1_WNf"
            />
          </div>
          <span 
            className="font-serif text-2xl font-black text-saju-primary leading-none cursor-pointer tracking-tight"
            onClick={() => setActiveScreen('dashboard')}
          >
            SajuMetrics
          </span>
        </div>

        {/* Configurations details */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-saju-primary/10 rounded-full border border-saju-primary/5">
            <span className="w-1.5 h-1.5 rounded-full bg-saju-accent animate-pulse" />
            <span className="font-mono text-[10px] text-saju-primary font-bold">UTC_CORE: OK</span>
          </div>
          <button 
            onClick={() => setShowConfig(!showConfig)}
            className="text-xs font-mono font-bold text-saju-secondary hover:text-white hover:bg-saju-secondary bg-saju-secondary-container/20 px-3 py-1.5 rounded-full border border-saju-secondary/20 transition-all cursor-pointer"
          >
            {selectedMbti} 기운 변경 {showConfig ? '▲' : '▼'}
          </button>
          <button className="text-saju-primary hover:opacity-80 transition-opacity p-2 rounded-xl hover:bg-saju-primary/5 cursor-pointer relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-saju-secondary rounded-full animate-ping" />
          </button>
        </div>
      </header>

      {/* Screen layout area */}
      <main className="flex-grow max-w-4xl w-full mx-auto px-6 pt-24 pb-8 flex flex-col">
        {/* Dynamic configuration overlay banner */}
        {showConfig && (
          <div className="mb-6 p-5 glass-card rounded-2xl border border-saju-secondary/35 shadow-md animate-fadeIn">
            <h3 className="font-serif text-base font-bold text-saju-primary mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-saju-secondary" /> 기상 흐름 설정 (MBTI 변경)
            </h3>
            <p className="text-xs text-saju-muted/80 mb-3 leading-relaxed">
              성향에 따라 명리학 음양오행 및 대입되는 자원 가치 사슬이 동기적으로 개조됩니다. 마음에 머무는 영혼 기질을 선택해 주십시오.
            </p>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {(['ENTJ', 'INTJ', 'ENFJ', 'INFJ', 'ENTP', 'INTP', 'ENFP', 'INFP', 'ESTJ', 'ISTJ', 'ESFJ', 'ISFJ', 'ESTP', 'ISTP', 'ESFP', 'ISFP'] as MBTI[]).map((type) => (
                <button
                  key={type}
                  onClick={() => { setSelectedMbti(type); setShowConfig(false); }}
                  className={`py-1.5 rounded-lg text-xs font-semibold font-mono tracking-wider cursor-pointer border transition-all ${
                    selectedMbti === type
                      ? 'bg-saju-secondary text-white border-saju-secondary shadow-md scale-[1.03]'
                      : 'bg-saju-bg hover:bg-saju-primary/5 text-saju-muted border-saju-dim/30'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Screen Router */}
        <div className="flex-grow flex flex-col">
          {activeScreen === 'dashboard' && (
            <Dashboard 
              selectedMbti={selectedMbti} 
              onNavigate={setActiveScreen} 
              onMbtiChange={setSelectedMbti}
            />
          )}

          {activeScreen === 'report' && (
            <Report 
              selectedMbti={selectedMbti} 
              onNavigate={setActiveScreen} 
            />
          )}

          {activeScreen === 'chatbot' && (
            <ChatBot 
              selectedMbti={selectedMbti} 
              onNavigate={setActiveScreen} 
            />
          )}

          {activeScreen === 'diary' && (
            <Diary 
              selectedMbti={selectedMbti} 
              onNavigate={setActiveScreen} 
            />
          )}
        </div>
      </main>
    </div>
  );
}


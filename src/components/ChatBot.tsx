import React, { useState, useEffect, useRef } from 'react';
import { MBTI, ChatMessage } from '../types';
import { mbtiSajuData } from '../data/mbtiSajuData';
import { Sparkles, Send, Mic, Compass, ShieldCheck, Heart, Moon, Brain, HelpCircle, Flame } from 'lucide-react';

interface ChatBotProps {
  selectedMbti: MBTI;
  onNavigate: (screen: 'dashboard' | 'report' | 'chatbot' | 'diary') => void;
}

export default function ChatBot({ selectedMbti, onNavigate }: ChatBotProps) {
  const data = mbtiSajuData[selectedMbti];
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [inputVal, setInputVal] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isDeepAnalysis, setIsDeepAnalysis] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  // Load initial messages on mount or MBTI change
  useEffect(() => {
    setMessages([
      {
        id: 'init-1',
        role: 'assistant',
        content: `다시 오셨군요. 당신의 우주적 신호가 변화하는 흐름을 지켜보고 있었습니다.`,
        timestamp: '오전 10:42'
      },
      {
        id: 'init-2',
        role: 'assistant',
        content: `${selectedMbti}로서 당신의 타고난 강점이 오늘 특히 날카롭습니다. 현재 당신의 '${data.energyTitle}' 파동과 정렬되어, 프로젝트를 개진하고 뜻을 펼치기에 조화로운 천명입니다. 오늘 혹시 염두에 두신 우주적 질문이나 조율하고 싶은 영역이 있을까요?`,
        timestamp: '오전 10:43'
      }
    ]);
  }, [selectedMbti]);

  // Scroll to bottom when messages are updated
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = () => {
    if (!inputVal.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: inputVal,
      timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    const userPrompt = inputVal;
    setInputVal('');
    setIsTyping(true);

    // Simulate AI response with matching metaphysical themes
    setTimeout(() => {
      let responseText = '';
      const promptLower = userPrompt.toLowerCase();

      // Simple keyword routing
      if (promptLower.includes('돈') || promptLower.includes('투자') || promptLower.includes('사업') || promptLower.includes('부자')) {
        responseText = `${selectedMbti}의 탁월한 실행력과 사주의 '${data.energyBadge}'이 합치되어 재화의 기운을 다수 응집하고 있습니다. 장기적인 가치망에 힘을 집중할 때, 무형 자산이 실체적 부로 치환되는 영속성을 보장받을 수 있을 것입니다.`;
      } else if (promptLower.includes('사랑') || promptLower.includes('연애') || promptLower.includes('사람') || promptLower.includes('대인')) {
        responseText = `당신에게 흐르는 ${data.energyTitle}은 자비로운 보듬음에 기초하고 있습니다. 타자의 심상을 먼저 어루만지는 성찰을 유지한다면, 갈등 구도가 도리어 평화롭고 신성한 상호 작용으로 개편될 것입니다.`;
      } else if (promptLower.includes('건강') || promptLower.includes('스트레스') || promptLower.includes('지침') || promptLower.includes('힘듬')) {
        responseText = `최근 운과 심리의 이격에 따른 압박이 누적된 것으로 감지됩니다. 지나친 통제를 버리고 침묵 속에서 호흡을 고르는 자연 치유가 필요합니다. 따스한 음다(飮茶)가 길조를 끌어당깁니다.`;
      } else if (promptLower.includes('일') || promptLower.includes('직업') || promptLower.includes('이직') || promptLower.includes('성공')) {
        responseText = `오늘의 운세인 관성 지수 ${data.gwanSeongScore}%는 조직과 과업 속에서의 당신의 성망을 수호합니다. 억지로 추진하기보단 가볍게 정돈할 때 지혜의 길이 열립니다.`;
      } else {
        responseText = `흥미로운 파동입니다. 당신이 제안한 질문은 '${selectedMbti}'의 본성과 명리학의 음양이 맞물리는 지점에 머물러 있습니다. ${isDeepAnalysis ? '심층 분석 알고리즘에 따르면,' : '통계적 보정을 거치면'} 이럴 때일수록 시야를 넓혀 근본 가치에 정렬하는 것이 귀인의 도움을 창출하는 요체가 됩니다.`;
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        content: responseText,
        timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
        deepAnalysis: isDeepAnalysis
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 900);
  };

  return (
    <div className="w-full flex-grow flex flex-col pt-4 overflow-hidden animate-fadeIn" style={{ height: 'max(650px, calc(100vh - 120px))' }} id="chatbot-screen">
      {/* Bot Chat Banner Wrapper */}
      <div className="flex items-center gap-3 p-4 bg-saju-bright/90 border-b border-slate-800 rounded-t-2xl shadow-sm z-10 w-full mb-3">
        <div className="w-11 h-11 rounded-full bg-saju-dim flex items-center justify-center overflow-hidden border-2 border-saju-secondary/40">
          <img
            alt="AI Avatar"
            className="object-cover w-full h-fullScale-105"
            referrerPolicy="no-referrer"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeuLYoHer6jTVFzXN3hSyhjrDkmQq6bZZ5Rvakm4f2WmvDTCG1HRGwK8OyDdudrcdLjliksmqBppX3ZnOTNOsSQ1cvgpO6iWcgeX_pVXgOYQJ6YIYxr89yBuEr_M1-NFh6pBk5VbvFbB15lLc5XlmMM_O_4G-IRAuwmga5V-oIUUm55Qp9dZI-nZSlR-Q2L9DADHD29rsgmJgJx7yDwq49dPSg_AX6nAN-0YtgXYhFrllK_XlpHBzhEl7MxPQ6N-aEuHXyQDWC1wiB"
          />
        </div>
        <div className="flex-grow">
          <h1 className="font-serif text-lg font-bold text-white leading-tight">Blue Moonlight</h1>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="w-2 h-2 rounded-full bg-saju-secondary animate-pulse"></span>
            <span className="font-mono text-[10px] text-saju-muted font-bold uppercase tracking-wider">
              {selectedMbti}의 기운과 조율됨
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-saju-secondary/20 text-saju-secondary border border-saju-secondary/10 text-xxs font-mono font-bold px-2 py-0.5 rounded-full">
            SAT_ACTIVE
          </span>
        </div>
      </div>

      {/* Main Cosmic Window Chat Canvas */}
      <div className="flex-grow overflow-y-auto px-4 py-6 cosmic-gradient relative flex flex-col justify-between rounded-xl shadow-inner min-h-[300px]">
        {/* Star Atmosphere background */}
        <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
          <div className="absolute top-[15%] left-[20%] w-72 h-72 bg-saju-secondary-container rounded-full blur-[100px]" />
          <div className="absolute bottom-[20%] right-[15%] w-64 h-64 bg-saju-accent rounded-full blur-[90px]" />
        </div>

        {/* Message elements container */}
        <div className="relative z-10 w-full flex-grow flex flex-col gap-5 py-2 max-w-2xl mx-auto overflow-y-auto">
          {/* Epoch alignment pill */}
          <div className="flex justify-center mb-2">
            <span className="bg-saju-primary-container/60 border border-saju-secondary/20 px-4 py-1 rounded-full font-mono text-[10px] text-saju-secondary-container backdrop-blur-md tracking-wider">
              천상의 정렬: 갑진년 (청룡의 해)
            </span>
          </div>

          {/* Render real log messages */}
          {messages.map((msg, index) => (
            <div
              key={msg.id}
              className={`flex flex-col max-w-[85%] animate-fadeIn ${
                msg.role === 'user' ? 'self-end items-end' : 'self-start items-start'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`p-4 shadow-md ${
                  msg.role === 'user'
                    ? 'bg-saju-secondary-container text-saju-secondary-heavy rounded-2xl rounded-tr-none font-sans font-medium border border-saju-secondary/20'
                    : 'glass-dark text-slate-100 rounded-2xl rounded-tl-none font-sans font-medium line-clamp-none border-l-4 border-l-saju-secondary'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                {msg.deepAnalysis && (
                  <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center gap-1 text-[10px] text-saju-secondary-container/90 font-mono">
                    <Brain className="w-3 h-3 text-saju-secondary-container" /> LOGIC_ALGO_DEEP_RUNNING
                  </div>
                )}
              </div>
              <span className="mt-1 px-1 font-mono text-[9px] text-saju-dim/80">
                {msg.timestamp}
              </span>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex flex-col items-start max-w-[85%] self-start">
              <div className="glass-dark text-slate-200 rounded-2xl rounded-tl-none p-4 flex items-center gap-1.5 border border-white/5 shadow-md">
                <span className="w-2.5 h-2.5 bg-saju-secondary-container rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2.5 h-2.5 bg-saju-secondary-container rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2.5 h-2.5 bg-saju-secondary-container rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Floating Indicator for active mode status overlay */}
        {isDeepAnalysis && (
          <div className="flex justify-center p-2 mb-2 relative z-10">
            <div className="bg-saju-primary border border-saju-secondary-container/30 px-4 py-1.5 rounded-full flex items-center gap-2 animate-pulse shadow-lg">
              <Brain className="w-3.5 h-3.5 text-saju-secondary-container" />
              <span className="font-mono text-[9px] text-saju-secondary-container font-extrabold uppercase tracking-widest">
                심층 분석 모드 활성화됨
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Input controls container at the bottom with functional toggle state switch */}
      <div className="bg-saju-bright p-4 border border-slate-800 rounded-b-2xl shadow-md z-10 w-full mb-3 space-y-3">
        {/* Deep analysis parameter control */}
        <div className="flex items-center justify-between bg-[#0F1115]/50 p-3 rounded-xl border border-slate-800 shadow-inner">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-saju-secondary/15 rounded-lg border border-saju-secondary/10 text-saju-secondary">
              <Brain className="w-4 h-4" />
            </div>
            <div>
              <p className="font-serif text-xs font-bold text-white">심층 분석 모드</p>
              <p className="font-mono text-[9px] text-saju-muted">
                명리정종(命理正宗)의 정밀 해석 수양 알고리즘을 추가 섭생합니다
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsDeepAnalysis(!isDeepAnalysis)}
            className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 relative cursor-pointer ${
              isDeepAnalysis ? 'bg-saju-secondary shadow-inner' : 'bg-slate-700'
            }`}
          >
            <div
              className={`w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-300 ${
                isDeepAnalysis ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Input entry slot */}
        <div className="flex items-center gap-3">
          <div className="flex-grow relative">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="달빛에게 오늘의 운명을 물어보세요..."
              className="w-full bg-[#0F1115]/80 text-white rounded-xl border border-slate-800 focus:outline-none focus:ring-1 focus:ring-saju-secondary font-sans text-sm py-3.5 pl-4 pr-10 shadow-inner placeholder:text-slate-500"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-saju-secondary transition-colors cursor-pointer">
              <Mic className="w-4 h-4" />
            </button>
          </div>
          <button
            onClick={handleSendMessage}
            className="w-12 h-12 bg-indigo-600 hover:bg-slate-800 border border-indigo-500/20 text-white rounded-xl flex items-center justify-center shadow-md active:scale-95 transition-transform cursor-pointer"
          >
            <Send className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      {/* Navigation Layout - active is 'chatbot', using exact <button> elements as requested by Spec */}
      <nav className="fixed bottom-0 left-0 w-full h-20 flex justify-around items-center px-4 pb-safe bg-saju-bright/90 backdrop-blur-2xl border-t border-slate-800 z-50 rounded-t-xl shadow-[0_-4px_24px_rgba(0,0,0,0.4)]">
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex flex-col items-center justify-center text-saju-muted hover:text-saju-secondary transition-all duration-200 cursor-pointer"
        >
          <span className="material-symbols-outlined text-md">dashboard</span>
          <span className="font-sans text-[11px] mt-0.5">대시보드</span>
        </button>
        <button
          onClick={() => onNavigate('report')}
          className="flex flex-col items-center justify-center text-saju-muted hover:text-saju-secondary transition-all duration-200 cursor-pointer"
        >
          <span className="material-symbols-outlined text-md">analytics</span>
          <span className="font-sans text-[11px] mt-0.5">리포트</span>
        </button>
        <button
          onClick={() => onNavigate('diary')}
          className="flex flex-col items-center justify-center text-saju-muted hover:text-saju-secondary transition-all duration-200 cursor-pointer"
        >
          <span className="material-symbols-outlined text-md">auto_stories</span>
          <span className="font-sans text-[11px] mt-0.5">다이어리</span>
        </button>
        <button
          className="flex flex-col items-center justify-center bg-saju-secondary/15 text-saju-secondary font-extrabold rounded-full px-5 py-1.5 transition-all duration-300 animate-pulse"
        >
          <span className="material-symbols-outlined text-md">psychology_alt</span>
          <span className="font-sans text-[11px] mt-0.5">상담</span>
        </button>
      </nav>
    </div>
  );
}

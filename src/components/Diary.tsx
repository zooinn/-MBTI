import React, { useState } from 'react';
import { MBTI, DiaryLog } from '../types';
import { mbtiSajuData } from '../data/mbtiSajuData';
import { Brain, Calendar, Info, Heart, Lightbulb, PenTool, Sparkles, ChevronLeft, ChevronRight, Check } from 'lucide-react';

interface DiaryProps {
  selectedMbti: MBTI;
  onNavigate: (screen: 'dashboard' | 'report' | 'chatbot' | 'diary') => void;
}

export default function Diary({ selectedMbti, onNavigate }: DiaryProps) {
  const data = mbtiSajuData[selectedMbti];

  // Initial dummy diary logs
  const [diaryLogs, setDiaryLogs] = useState<Record<number, DiaryLog>>({
    1: { id: 'd-1', date: '2023-11-01', rawText: '순리대로 풀리는 날', mbti: selectedMbti, sajuInsight: '안온한 정렬', moodIndex: 75, luckIndex: 80, symbol: 'circle' },
    2: { id: 'd-2', date: '2023-11-02', rawText: '결정에 지연 발생', mbti: selectedMbti, sajuInsight: '정체된 사유', moodIndex: 45, luckIndex: 50, symbol: 'change_history' },
    3: { id: 'd-3', date: '2023-11-03', rawText: '돌발 변수 발생 했으나 기개로 돌파', mbti: selectedMbti, sajuInsight: '전격적인 성찰', moodIndex: 85, luckIndex: 90, symbol: 'bolt' },
    4: { id: 'd-4', date: '2023-11-04', rawText: '평온한 주말 마루리', mbti: selectedMbti, sajuInsight: '상생 정비', moodIndex: 70, luckIndex: 70, symbol: 'square' },
    7: { id: 'd-7', date: '2023-11-07', rawText: '사람들과 가벼운 화합', mbti: selectedMbti, sajuInsight: '비견 상조', moodIndex: 80, luckIndex: 75, symbol: 'circle' },
    10: { id: 'd-10', date: '2023-11-10', rawText: '엄청 바쁜 금요일', mbti: selectedMbti, sajuInsight: '관성 집결', moodIndex: 90, luckIndex: 85, symbol: 'bolt' },
    14: { id: 'd-14', date: '2023-11-14', rawText: '아이디어가 쏟아짐', mbti: selectedMbti, sajuInsight: '식상 기예 활성화', moodIndex: 85, luckIndex: 80, symbol: 'circle' },
    18: { id: 'd-18', date: '2023-11-18', rawText: '묵직하고 조용히 복기', mbti: selectedMbti, sajuInsight: '중화 편안', moodIndex: 70, luckIndex: 75, symbol: 'square' },
    22: { id: 'd-22', date: '2023-11-22', rawText: '조정 단계의 하루', mbti: selectedMbti, sajuInsight: '조율 마찰', moodIndex: 60, luckIndex: 65, symbol: 'change_history' },
    28: { id: 'd-28', date: '2023-11-28', rawText: '성취 압박 발생', mbti: selectedMbti, sajuInsight: '극제 압력', moodIndex: 50, luckIndex: 60, symbol: 'bolt' },
  });

  const [inputVal, setInputVal] = useState('');
  const [selectedDay, setSelectedDay] = useState<number | null>(3); // Default view Friday Nov 3rd
  const [justAdded, setJustAdded] = useState(false);

  // Add diary log logic
  const handleAddDiary = () => {
    if (!inputVal.trim()) return;

    // Pick a pseudo-random day not occupied, e.g., today count
    const targetDay = selectedDay || Math.floor(Math.random() * 25) + 5;
    const moodIdx = Math.floor(Math.random() * 40) + 60; // 60-100
    const symbolsArr: ('circle' | 'change_history' | 'bolt' | 'square')[] = ['circle', 'change_history', 'bolt', 'square'];
    const randomSymbol = symbolsArr[Math.floor(Math.random() * symbolsArr.length)];

    const newLog: DiaryLog = {
      id: `diary-${Date.now()}`,
      date: `2023-11-${targetDay < 10 ? '0' + targetDay : targetDay}`,
      rawText: inputVal,
      mbti: selectedMbti,
      sajuInsight: `${data.energyTitle}의 반사 파동으로 조율됨`,
      moodIndex: moodIdx,
      luckIndex: data.todayIndex,
      symbol: randomSymbol
    };

    setDiaryLogs(prev => ({
      ...prev,
      [targetDay]: newLog
    }));
    setInputVal('');
    setSelectedDay(targetDay);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  // Convert symbol into Material Symbols or JSX Icon representation
  const renderSymbolIcon = (symbol: 'circle' | 'change_history' | 'bolt' | 'square') => {
    switch (symbol) {
      case 'circle':
        return <span className="material-symbols-outlined text-xs text-saju-accent" style={{ fontVariationSettings: "'FILL' 1" }}>circle</span>;
      case 'change_history':
        return <span className="material-symbols-outlined text-xs text-saju-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>change_history</span>;
      case 'bolt':
        return <span className="material-symbols-outlined text-xs text-red-500" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>;
      case 'square':
        return <span className="material-symbols-outlined text-xs text-saju-primary" style={{ fontVariationSettings: "'FILL' 1" }}>square</span>;
      default:
        return null;
    }
  };

  // Generate calendar days
  const calendarDays: React.ReactNode[] = [];
  // Dummy starting offsets for Nov 2023 (Wed is Nov 1st)
  // Sun 29, Mon 30, Tue 31 are offsets from Oct
  const offsets = [
    { day: 29, offset: true },
    { day: 30, offset: true },
    { day: 31, offset: true }
  ];

  offsets.forEach((off, idx) => {
    calendarDays.push(
      <div key={`off-${idx}`} className="aspect-square flex flex-col items-center justify-center opacity-20 text-xs font-serif">
        {off.day}
      </div>
    );
  });

  // Days 1 to 30 of Nov
  for (let i = 1; i <= 30; i++) {
    const log = diaryLogs[i];
    const isSelected = selectedDay === i;
    calendarDays.push(
      <div
        key={`day-${i}`}
        onClick={() => setSelectedDay(i)}
        className={`aspect-square flex flex-col items-center justify-center rounded-xl transition-all relative cursor-pointer ${
          isSelected
            ? 'bg-saju-secondary/25 border-2 border-saju-secondary font-bold scale-[1.03]'
            : 'bg-saju-bright hover:bg-saju-primary/5 border border-slate-800'
        }`}
      >
        <span className={`text-[11px] font-mono ${isSelected ? 'text-saju-secondary font-extrabold' : 'text-saju-muted'}`}>
          {i}
        </span>
        {log ? (
          <div className="mt-1 flex items-center justify-center scale-75 md:scale-90">
            {renderSymbolIcon(log.symbol)}
          </div>
        ) : (
          <div className="w-1.5 h-1.5 bg-slate-700 rounded-full mt-1.5" />
        )}
        {/* Spot anchor dot for selected with active log */}
        {i === 3 && (
          <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-saju-secondary rounded-full" />
        )}
      </div>
    );
  }

  const activeLog = selectedDay ? diaryLogs[selectedDay] : null;

  return (
    <div className="w-full pb-24 animate-fadeIn" id="diary-screen">
      {/* Top micro announcement */}
      <section className="mb-6 mt-4 flex items-start gap-3.5 p-4 glass-card rounded-2xl border-l-4 border-l-saju-secondary shadow-sm">
        <span className="material-symbols-outlined text-saju-secondary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
          psychology
        </span>
        <div className="space-y-1">
          <p className="font-mono text-[10px] text-saju-secondary font-bold uppercase tracking-[0.2em]">운명 심리 인사이트</p>
          <p className="text-xs text-saju-muted leading-relaxed">
            AI가 당신의 상태를 분석 중입니다: {selectedMbti} 특유의 목표 집념과 자기 충족 압박이 최근의 영혼 피로도를 잠재적으로 높인 것으로 보입니다. 이번 기조는 {data.energyTitle}의 영향력 하에 정화되도록 감정 다이어리에 기록을 축적하시는 것이 이로운 기운을 부릅니다.
          </p>
        </div>
      </section>

      {/* Diary Entry slot */}
      <section className="mb-6">
        <h2 className="font-serif text-xl md:text-2xl text-saju-primary font-bold mb-3 flex items-center gap-2">
          <PenTool className="w-5 h-5 text-saju-secondary" /> 오늘의 기운 기록
        </h2>
        <div className="glass-card rounded-2xl p-6 space-y-4 shadow-sm">
          <p className="font-serif text-sm font-semibold text-saju-primary">오늘의 느낌이나 명상을 기록해보세요.</p>
          
          <div className="relative">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddDiary()}
              placeholder="오늘의 기분이나 신체 피드백을 서술해주세요..."
              className="w-full bg-transparent border-b border-saju-dim focus:border-saju-primary py-3 px-0 font-sans text-base transition-colors focus:ring-0 focus:outline-none placeholder:text-saju-muted/50"
            />
            <button
              onClick={handleAddDiary}
              className="absolute right-0 bottom-2.5 text-saju-primary hover:scale-105 transition-all text-sm font-semibold flex items-center gap-1 bg-saju-secondary-container/20 px-3 py-1 rounded-full border border-saju-secondary/15 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-saju-secondary" /> 기록
            </button>
          </div>

          <p className="text-xxs font-mono text-saju-muted italic tracking-wide">
            AI 카운셀러가 문장의 감각 인자를 분석하여 사주 상생 지표와 연계하여 지도합니다.
          </p>

          {justAdded && (
            <div className="bg-emerald-500/10 text-emerald-400 p-2.5 rounded-lg text-xs flex items-center gap-2 border border-emerald-500/20">
              <Check className="w-4 h-4 text-emerald-400" /> 다이어리에 {selectedDay}일 기록이 신성 조율되었습니다!
            </div>
          )}
        </div>
      </section>

      {/* Calendar widget area with interactive detail view */}
      <section className="mb-6">
        <div className="flex justify-between items-end mb-3">
          <div>
            <span className="text-xxs font-mono text-saju-muted tracking-widest uppercase">Parchment Calendar</span>
            <h2 className="font-serif text-xl md:text-2xl text-saju-primary font-bold">2023년 11월</h2>
          </div>
          <div className="flex gap-2">
            <button className="p-2.5 glass-card rounded-full hover:bg-saju-primary/5 transition-colors text-saju-muted">
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button className="p-2.5 glass-card rounded-full hover:bg-saju-primary/5 transition-colors text-saju-muted">
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 shadow-sm">
          {/* Days of week header */}
          <div className="grid grid-cols-7 text-center mb-3 font-mono text-[10px] text-saju-muted font-bold tracking-[0.2em]">
            <span>일</span>
            <span>월</span>
            <span>화</span>
            <span>수</span>
            <span>목</span>
            <span>금</span>
            <span>토</span>
          </div>

          {/* Grid list days */}
          <div className="grid grid-cols-7 gap-2">
            {calendarDays}
          </div>
        </div>

        {/* Selected date log details overlay panel */}
        {activeLog && (
          <div className="mt-4 p-5 bg-saju-bright/60 rounded-2xl border border-saju-primary/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 animate-fadeIn">
            <div className="space-y-1.5 flex-grow">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-saju-secondary font-bold">
                  Nov {selectedDay}, 2023
                </span>
                <span className="inline-flex items-center gap-1 scale-75">
                  {renderSymbolIcon(activeLog.symbol)}
                  <span className="font-mono text-[9px] text-saju-muted bg-saju-bg px-2 py-0.5 rounded border border-slate-800">
                    {activeLog.sajuInsight}
                  </span>
                </span>
              </div>
              <p className="font-serif text-base font-bold text-saju-primary leading-snug">
                &ldquo;{activeLog.rawText}&rdquo;
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center bg-saju-bright p-2 rounded-xl border border-slate-800 min-w-[70px]">
                <div className="text-[9px] font-mono text-saju-muted uppercase">기분 지수</div>
                <div className="font-serif text-lg font-bold text-saju-secondary">{activeLog.moodIndex}%</div>
              </div>
              <div className="text-center bg-saju-bright p-2 rounded-xl border border-slate-800 min-w-[70px]">
                <div className="text-[9px] font-mono text-saju-muted uppercase">운 정렬도</div>
                <div className="font-serif text-lg font-bold text-saju-accent">{activeLog.luckIndex}%</div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Emotion Context Line charts comparing luck vs mood */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-3">
          <div>
            <span className="text-xxs font-mono text-saju-muted tracking-widest uppercase">Correlation Analysis</span>
            <h2 className="font-serif text-xl md:text-2xl text-saju-primary font-bold">나의 감정 컨텍스트</h2>
          </div>
          <span className="font-mono text-[10px] text-saju-muted bg-saju-dim/30 px-3 py-1 rounded-full font-bold">
            지난 7일 동기화
          </span>
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-6 shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <p className="font-mono text-[10px] text-saju-accent font-bold tracking-widest uppercase">상관 관계 심층 분석</p>
              <p className="font-serif text-lg font-bold text-saju-primary">운명 vs 편안 심리</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-saju-accent" />
                <span className="font-sans text-xs text-saju-muted">타고난 운</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-saju-secondary" />
                <span className="font-sans text-xs text-saju-muted">현재 기분</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-saju-primary" />
                <span className="font-mono text-xs text-saju-muted">MBTI 상태 ({selectedMbti})</span>
              </div>
            </div>
          </div>

          {/* Dual lines SVG graph */}
          <div className="h-44 w-full relative mt-4">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 400 150">
              {/* Grid guide rules */}
              <line stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.5" x1="0" x2="400" y1="25" y2="25"></line>
              <line stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.5" x1="0" x2="400" y1="75" y2="75"></line>
              <line stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.5" x1="0" x2="400" y1="125" y2="125"></line>

              {/* Luck Path (Smooth Curve - Teal/Emerald Accent) */}
              <path
                d="M 0,80 C 50,30 100,120 150,70 S 250,10 300,90 S 400,30"
                fill="none"
                stroke="#34D399"
                strokeWidth="2.5"
                style={{ strokeLinecap: 'round' }}
              />

              {/* Actual Mood Path (Angular peaks - Indigo) */}
              <polyline
                fill="none"
                points="0,95 60,110 120,40 180,85 240,30 300,100 360,55 400,70"
                stroke="#818CF8"
                strokeWidth="2"
                style={{ strokeLinecap: 'round', strokeLinejoin: 'round' }}
              />

              {/* Point highlights */}
              <circle cx="240" cy="30" fill="#818CF8" r="4" />
              <text fill="#818CF8" className="font-serif font-bold text-[10px]" textAnchor="middle" x="240" y="20">
                최고의 흐름 정점
              </text>
            </svg>
          </div>

          <div className="p-4 bg-saju-primary-container/5 rounded-xl border border-saju-primary/10">
            <p className="text-xs text-saju-muted leading-relaxed">
              <span className="font-bold text-saju-primary">인사이트 종합 요약:</span> 지난 {selectedDay || 3}일 간, &lsquo;현재 기분&rsquo; 파동이 운명의 가라앉음을 의연하게 극복해낸 기류는 ENTJ/INFP 특유의 고수 역량이 작용한 우호적 성취입니다. 당신의 지적 지향적 심상이 수액을 수유하여 환경적 불운을 가뜬하게 탈피시켰습니다.
            </p>
          </div>
        </div>
      </section>

      {/* Navigation Layout - active is 'diary', using exact <a> elements with <span> as requested by navigation spec */}
      <nav className="fixed bottom-0 left-0 w-full h-20 flex justify-around items-center px-4 pb-safe bg-saju-bright/90 backdrop-blur-2xl border-t border-slate-800 z-50 rounded-t-xl shadow-[0_-4px_24px_rgba(0,0,0,0.4)]">
        <a
          onClick={(e) => { e.preventDefault(); onNavigate('dashboard'); }}
          href="#"
          className="flex flex-col items-center justify-center text-saju-muted hover:text-saju-secondary transition-all duration-200"
        >
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-label-sm font-label-sm">대시보드</span>
        </a>
        <a
          onClick={(e) => { e.preventDefault(); onNavigate('report'); }}
          href="#"
          className="flex flex-col items-center justify-center text-saju-muted hover:text-saju-secondary transition-all duration-200"
        >
          <span className="material-symbols-outlined">analytics</span>
          <span className="text-label-sm font-label-sm">리포트</span>
        </a>
        <a
          href="#"
          className="flex flex-col items-center justify-center bg-saju-secondary/15 text-saju-secondary font-extrabold rounded-full px-5 py-1.5 transition-all duration-300 animate-pulse"
        >
          <span className="material-symbols-outlined">auto_stories</span>
          <span className="text-label-sm font-label-sm">다이어리</span>
        </a>
        <a
          onClick={(e) => { e.preventDefault(); onNavigate('chatbot'); }}
          href="#"
          className="flex flex-col items-center justify-center text-saju-muted hover:text-saju-secondary transition-all duration-200"
        >
          <span className="material-symbols-outlined">psychology_alt</span>
          <span className="text-label-sm font-label-sm">상담</span>
        </a>
      </nav>
    </div>
  );
}

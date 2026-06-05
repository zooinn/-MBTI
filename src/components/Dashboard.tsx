import React from 'react';
import { MBTI } from '../types';
import { mbtiSajuData } from '../data/mbtiSajuData';
import { Sparkles, Calendar, Zap, Lightbulb, Compass, ChevronRight, Award } from 'lucide-react';

interface DashboardProps {
  selectedMbti: MBTI;
  onNavigate: (screen: 'dashboard' | 'report' | 'chatbot' | 'diary') => void;
  onMbtiChange: (mbti: MBTI) => void;
}

export default function Dashboard({ selectedMbti, onNavigate, onMbtiChange }: DashboardProps) {
  const data = mbtiSajuData[selectedMbti];

  // SVG dimensions for smooth sinusoidal wave
  const svgWidth = 500;
  const svgHeight = 200;
  // Generate curve path from data.weeklyFlow
  const points = data.weeklyFlow.map((val, i) => {
    const x = (i / 6) * (svgWidth - 60) + 30;
    const y = svgHeight - (val / 100) * (svgHeight - 60) - 20;
    return { x, y, val };
  });

  // Calculate curve cubic bezier points
  let pathD = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i];
    const next = points[i + 1];
    const cpX1 = curr.x + (next.x - curr.x) / 2;
    const cpY1 = curr.y;
    const cpX2 = curr.x + (next.x - curr.x) / 2;
    const cpY2 = next.y;
    pathD += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${next.x} ${next.y}`;
  }

  const daysOfWeek = ['월', '화', '수', '목', '금', '토', '일'];

  return (
    <div className="w-full pb-24 animate-fadeIn" id="dashboard-screen">
      {/* MBTI Quick Switcher Pill section */}
      <div className="mb-6 flex flex-wrap items-center gap-2 p-4 glass-card rounded-2xl">
        <span className="font-label-sm text-xs text-saju-secondary font-bold flex items-center gap-1">
          <Compass className="w-3.5 h-3.5" /> 기상 흐름 전환:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(mbtiSajuData) as MBTI[]).map((type) => (
            <button
              key={type}
              onClick={() => onMbtiChange(type)}
              className={`px-3 py-1 rounded-full text-xs font-semibold font-mono tracking-wider transition-all cursor-pointer ${
                selectedMbti === type
                  ? 'bg-saju-secondary text-white shadow-md border border-saju-secondary scale-105'
                  : 'bg-saju-bright hover:bg-saju-dim/30 text-saju-muted border border-saju-dim/30'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Hero Header Section */}
      <section className="mb-8">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-3 mb-4">
          <span className="bg-saju-secondary/15 text-saju-secondary px-3.5 py-1 rounded-full text-xs font-bold tracking-wide shadow-sm flex items-center gap-1">
            <Sparkles className="w-3 h-3 animate-pulse" /> 데일리 인사이트
          </span>
          <span className="bg-saju-secondary/20 text-saju-secondary px-3.5 py-1 rounded-full text-xs font-bold font-mono tracking-widest border border-saju-secondary/10">
            {selectedMbti} - {data.mbtiName}
          </span>
        </div>
        <h1 className="font-serif text-3xl md:text-4xl text-saju-primary tracking-tight leading-tight max-w-3xl">
          {data.dashboardGreeting}
        </h1>
      </section>

      {/* Core Dynamic 운세지수 Card */}
      <section className="mb-8 glass-card rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 shadow-sm">
        {/* Progress gauge dial */}
        <div className="relative w-48 h-48 flex items-center justify-center flex-shrink-0">
          <svg className="absolute inset-0 w-full h-full transform -rotate-90">
            <circle
              className="text-saju-dim/10"
              cx="96"
              cy="96"
              fill="transparent"
              r="80"
              stroke="currentColor"
              strokeWidth="10"
            ></circle>
            <circle
              className="text-saju-secondary"
              cx="96"
              cy="96"
              fill="transparent"
              r="80"
              stroke="currentColor"
              strokeDasharray={502.6}
              strokeDashoffset={502.6 - (502.6 * data.todayIndex) / 100}
              strokeLinecap="round"
              strokeWidth="10"
              style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.22, 1, 0.36, 1)' }}
            ></circle>
          </svg>
          <div className="text-center">
            <div className="font-serif text-5xl font-extrabold text-saju-primary">{data.todayIndex}%</div>
            <div className="font-mono text-xxs text-saju-muted/70 uppercase tracking-widest mt-1">운세 지수</div>
          </div>
        </div>

        {/* Fortune Description card */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl text-saju-primary font-bold">오늘의 종합 운명 정렬</h2>
          <p className="text-saju-muted text-base leading-relaxed">
            {data.todayReading}
          </p>
          <div className="flex items-center gap-1.5 text-xs text-saju-accent font-semibold font-mono">
            <Award className="w-3.5 h-3.5" /> SOUL_COMPATIBILITY_ALIGN_OK
          </div>
        </div>
      </section>

      {/* Grid: Secondary Insight Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {/* Yongsin Success Key */}
        <div className="glass-card hover:shadow-md transition-shadow rounded-2xl p-5 border-t-2 border-saju-accent/50 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-2 font-mono text-[11px] text-saju-accent font-bold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5" /> 성공 열쇠 (용신)
            </div>
            <h3 className="font-serif text-lg font-bold text-saju-primary mb-2">집중이 필요한 기운</h3>
          </div>
          <div className="mt-4 p-3 bg-saju-accent/5 rounded-xl border border-saju-accent/15">
            <p className="text-sm font-semibold text-saju-accent">
              {data.focusArea}
            </p>
          </div>
        </div>

        {/* Gyeok-Guk Achiever Type */}
        <div className="glass-card hover:shadow-md transition-shadow rounded-2xl p-5 border-t-2 border-saju-secondary/50 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-2 font-mono text-[11px] text-saju-secondary font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" /> 성취 성향 (격국)
            </div>
            <h3 className="font-serif text-lg font-bold text-saju-primary mb-1">
              {data.structureTitle}
            </h3>
          </div>
          <p className="text-xs text-saju-muted leading-relaxed mt-2">
            {data.structureReading}
          </p>
        </div>

        {/* Lucky Item */}
        <div className="glass-card hover:shadow-md transition-shadow rounded-2xl p-5 border-t-2 border-slate-400/50 flex flex-col justify-between cursor-pointer group" onClick={() => onNavigate('chatbot')}>
          <div>
            <div className="flex items-center gap-1.5 mb-2 font-mono text-[11px] text-saju-muted font-bold uppercase tracking-wider">
              <Lightbulb className="w-3.5 h-3.5" /> 행운의 메타 요소
            </div>
            <h3 className="font-serif text-lg font-bold text-saju-primary mb-1">행운의 물품 & 의례</h3>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-saju-muted/80 bg-saju-bg/50 p-3 rounded-xl border border-saju-dim/30 group-hover:bg-saju-secondary/15 group-hover:text-saju-secondary transition-all">
            <span className="font-medium font-serif">{data.luckyItem}</span>
            <ChevronRight className="w-4 h-4 text-saju-muted group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </section>

      {/* Wave chart section */}
      <section className="glass-card rounded-3xl p-6 md:p-8 mb-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xxs font-mono text-saju-muted tracking-[0.14em] uppercase">Energy Waves</span>
            <h2 className="font-serif text-2xl text-saju-primary font-bold mt-1">주간 운세 흐름</h2>
            <p className="text-xs text-saju-muted/80 max-w-xl mt-1 leading-relaxed">
              우주적 에너지가 미세한 주기적 파동을 대칭적으로 그립니다. 이번 주는 주말을 대비하여 목(木)과 금(金)의 기조가 서서히 충원됩니다.
            </p>
          </div>
          <div className="bg-saju-bg p-3.5 rounded-xl text-center border border-saju-dim/20 md:min-w-[120px] shadow-inner">
            <div className="text-[10px] font-mono text-saju-muted uppercase tracking-widest">주간 평균 지수</div>
            <div className="font-serif text-2xl font-extrabold text-saju-primary">84%</div>
          </div>
        </div>

        {/* SVG Bezier Wave Graph */}
        <div className="w-full h-48 overflow-visible relative mt-4">
          <svg
            className="w-full h-full overflow-visible"
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            preserveAspectRatio="none"
          >
            {/* Grid Horizontal Guide lines */}
            <line stroke="rgba(255, 255, 255, 0.08)" strokeDasharray="3,3" strokeWidth="0.5" x1="0" x2={svgWidth} y1={svgHeight * 0.25} y2={svgHeight * 0.25}></line>
            <line stroke="rgba(255, 255, 255, 0.08)" strokeDasharray="3,3" strokeWidth="0.5" x1="0" x2={svgWidth} y1={svgHeight * 0.50} y2={svgHeight * 0.50}></line>
            <line stroke="rgba(255, 255, 255, 0.08)" strokeDasharray="3,3" strokeWidth="0.5" x1="0" x2={svgWidth} y1={svgHeight * 0.75} y2={svgHeight * 0.75}></line>

            {/* Gradient fill under the curve */}
            <defs>
              <linearGradient id="waveGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#818cf8" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#0F1115" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Area path */}
            <path
              d={`${pathD} L ${points[points.length - 1].x} ${svgHeight - 10} L ${points[0].x} ${svgHeight - 10} Z`}
              fill="url(#waveGradient)"
            />

            {/* Curve stroke */}
            <path
              d={pathD}
              fill="none"
              stroke="#818cf8"
              strokeWidth="3.5"
              style={{ strokeLinecap: 'round' }}
            />

            {/* Active Nodes on Friday (Day 4) or highest value */}
            {points.map((pt, i) => {
              const isFriday = i === 4; // Friday highlighted
              return (
                <g key={i}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isFriday ? 6 : 4}
                    fill={isFriday ? '#818cf8' : '#161921'}
                    stroke="#818cf8"
                    strokeWidth={isFriday ? 3 : 1.5}
                    className="transition-all hover:scale-125"
                  />
                  {isFriday && (
                    <text
                      x={pt.x}
                      y={pt.y - 12}
                      textAnchor="middle"
                      className="font-serif font-bold text-xs"
                      fill="var(--color-saju-primary)"
                    >
                      {pt.val}%
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {/* X axis labels */}
          <div className="absolute bottom-[-15px] left-0 w-full flex justify-between px-6 font-semibold text-xs text-saju-muted/60">
            {daysOfWeek.map((day, dIdx) => (
              <span key={day} className={dIdx === 4 ? "text-saju-primary font-bold underline decoration-saju-accent decoration-2" : ""}>
                {day}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Floating Action CTA Button - Navigates via push transition */}
      <section className="mt-12">
        <button
          onClick={() => onNavigate('report')}
          className="w-full bg-indigo-600 hover:bg-slate-800 border border-indigo-500/20 text-white py-5 px-8 rounded-2xl flex items-center justify-between shadow-lg group hover:scale-[1.01] transition-all cursor-pointer"
        >
          <span className="font-serif text-lg font-bold tracking-tight text-white">
            프리미엄 주간 전략 리포트 확인하기
          </span>
          <ChevronRight className="w-5 h-5 text-indigo-400 group-hover:translate-x-2 transition-transform" />
        </button>
      </section>

      {/* Navigation Layout with strict <a> tags as requested by spec */}
      <nav className="fixed bottom-0 left-0 w-full h-20 flex justify-around items-center px-4 pb-safe bg-saju-bright/90 backdrop-blur-2xl border-t border-slate-800 z-50 rounded-t-xl shadow-[0_-4px_24px_rgba(0,0,0,0.4)]">
        <a
          onClick={(e) => { e.preventDefault(); onNavigate('dashboard'); }}
          href="#"
          className="flex flex-col items-center justify-center bg-saju-secondary/15 text-saju-secondary font-extrabold rounded-full px-5 py-1.5 transition-all duration-300"
        >
          <span className="material-symbols-outlined text-md">dashboard</span>
          <span className="font-sans text-[11px] mt-0.5">대시보드</span>
        </a>
        <a
          onClick={(e) => { e.preventDefault(); onNavigate('report'); }}
          href="#"
          className="flex flex-col items-center justify-center text-saju-muted hover:text-saju-secondary transition-all duration-200"
        >
          <span className="material-symbols-outlined text-md">analytics</span>
          <span className="font-sans text-[11px] mt-0.5">리포트</span>
        </a>
        <a
          onClick={(e) => { e.preventDefault(); onNavigate('diary'); }}
          href="#"
          className="flex flex-col items-center justify-center text-saju-muted hover:text-saju-secondary transition-all duration-200"
        >
          <span className="material-symbols-outlined text-md">auto_stories</span>
          <span className="font-sans text-[11px] mt-0.5">다이어리</span>
        </a>
        <a
          onClick={(e) => { e.preventDefault(); onNavigate('chatbot'); }}
          href="#"
          className="flex flex-col items-center justify-center text-saju-muted hover:text-saju-secondary transition-all duration-200"
        >
          <span className="material-symbols-outlined text-md">psychology_alt</span>
          <span className="font-sans text-[11px] mt-0.5">상담</span>
        </a>
      </nav>
    </div>
  );
}

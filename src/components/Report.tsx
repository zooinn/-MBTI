import React from 'react';
import { MBTI } from '../types';
import { mbtiSajuData } from '../data/mbtiSajuData';
import { Shield, BookOpen, Layers, Award, FileText, Compass, Download, MessageSquareCode } from 'lucide-react';

interface ReportProps {
  selectedMbti: MBTI;
  onNavigate: (screen: 'dashboard' | 'report' | 'chatbot' | 'diary') => void;
}

export default function Report({ selectedMbti, onNavigate }: ReportProps) {
  const data = mbtiSajuData[selectedMbti];

  // SVG Radar coordinates generator for the pentagram (목(=0), 화(=72), 토(=144), 금(=216), 수(=288) degrees)
  const radarRadius = 60;
  const cx = 100;
  const cy = 100;
  const angles = [0, 72, 144, 216, 288]; // standard pentagon angles in degrees

  // Adjust score percentage of each element
  const getRadarPoint = (angleIdx: number, val: number) => {
    const angleRad = ((angles[angleIdx] - 90) * Math.PI) / 180;
    const distance = (val / 100) * radarRadius;
    const x = cx + distance * Math.cos(angleRad);
    const y = cy + distance * Math.sin(angleRad);
    return `${x},${y}`;
  };

  const getGridPoints = (angleIdx: number, scale: number) => {
    const angleRad = ((angles[angleIdx] - 90) * Math.PI) / 180;
    const distance = scale * radarRadius;
    const x = cx + distance * Math.cos(angleRad);
    const y = cy + distance * Math.sin(angleRad);
    return `${x},${y}`;
  };

  // Build polygon coordinates
  const radarPointsString = [
    getRadarPoint(0, data.radarScores.wood),
    getRadarPoint(1, data.radarScores.fire),
    getRadarPoint(2, data.radarScores.earth),
    getRadarPoint(3, data.radarScores.metal),
    getRadarPoint(4, data.radarScores.water)
  ].join(' ');

  const gridScale1 = [0, 1, 2, 3, 4].map(idx => getGridPoints(idx, 1.0)).join(' ');
  const gridScale2 = [0, 1, 2, 3, 4].map(idx => getGridPoints(idx, 0.75)).join(' ');
  const gridScale3 = [0, 1, 2, 3, 4].map(idx => getGridPoints(idx, 0.5)).join(' ');
  const gridScale4 = [0, 1, 2, 3, 4].map(idx => getGridPoints(idx, 0.25)).join(' ');

  return (
    <div className="w-full pb-24 animate-fadeIn" id="report-screen">
      {/* Title banner */}
      <section className="mb-8 text-center md:text-left space-y-2 mt-4">
        <p className="font-mono text-xs text-saju-accent tracking-[0.2em] font-extrabold uppercase">
          기밀 형이상학 정보 • CLASSIFIED METAPHYSICS REPORT
        </p>
        <h1 className="font-serif text-3xl md:text-5xl text-saju-primary font-bold leading-tight">
          전략적 생애 분석 리포트
        </h1>
        <p className="font-sans text-base text-saju-muted/80 max-w-xl">
          전통 명리학과 행동 예측 모델을 결합한 의사결정 전략 보고서
        </p>
      </section>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Left column (Bento major contents card) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="glass-card rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center overflow-hidden shadow-sm">
            <div className="w-full md:w-1/2 space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-mono text-[10px] text-saju-muted tracking-[0.14em]">ENERGY_DISTRIBUTION.v2</span>
              </div>
              <h2 className="font-serif text-2xl text-saju-primary font-bold">자원 및 에너지 분석</h2>
              
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-saju-secondary-container text-saju-secondary font-bold px-3 py-1 rounded-full text-xs shadow-sm font-sans">
                  {data.energyBadge}
                </span>
                <span className="text-saju-muted text-xs font-mono">Soul Architecture</span>
              </div>

              {/* Progress Bar 1 */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-serif font-bold text-saju-primary">자기 통제력 및 리더십</span>
                  <span className="font-mono font-bold text-xs text-saju-muted">관성 (Gwan-seong)</span>
                </div>
                <div className="h-2 w-full bg-saju-dim/30 rounded-full overflow-hidden">
                  <div className="h-full bg-saju-primary rounded-full transition-all duration-1000" style={{ width: `${data.gwanSeongScore}%` }}></div>
                </div>
                <p className="text-xs text-saju-muted/90 italic leading-relaxed">
                  현재의 에너지 주기에서 높은 조직 규율과 경영진의 존재감이 감지됩니다.
                </p>
              </div>

              {/* Progress Bar 2 */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-serif font-bold text-saju-primary">아이디어 수익화 능력</span>
                  <span className="font-mono font-bold text-xs text-saju-muted">식신생재 (Sik-sin-saeng-jae)</span>
                </div>
                <div className="h-2 w-full bg-saju-dim/30 rounded-full overflow-hidden">
                  <div className="h-full bg-saju-accent rounded-full transition-all duration-1000" style={{ width: `${data.sikSinScore}%` }}></div>
                </div>
                <p className="text-xs text-saju-muted/90 italic leading-relaxed">
                  창의적인 개념을 지속 가능한 자본 성장으로 전환하기 위한 최적의 정렬 상태입니다.
                </p>
              </div>
            </div>

            {/* Radar representation chart (SVG) */}
            <div className="w-full md:w-1/2 flex justify-center py-4 relative">
              <div className="relative w-64 h-64">
                <svg className="w-full h-full transform -rotate-[18deg]" viewBox="0 0 200 200">
                  {/* Pentagonal grids */}
                  <polygon className="stroke-saju-muted/15 fill-none stroke-[0.8]" points={gridScale1} />
                  <polygon className="stroke-saju-muted/15 fill-none stroke-[0.8]" points={gridScale2} />
                  <polygon className="stroke-saju-muted/15 fill-none stroke-[0.8]" points={gridScale3} />
                  <polygon className="stroke-saju-muted/15 fill-none stroke-[0.8]" points={gridScale4} />

                  {/* Axes lines */}
                  {angles.map((angleValue, index) => {
                    const angleRad = ((angleValue - 90) * Math.PI) / 180;
                    const endX = cx + radarRadius * Math.cos(angleRad);
                    const endY = cy + radarRadius * Math.sin(angleRad);
                    return (
                      <line
                        key={index}
                        x1={cx}
                        y1={cy}
                        x2={endX}
                        y2={endY}
                        className="stroke-saju-muted/15 stroke-[0.8]"
                      />
                    );
                  })}

                  {/* Data poly area */}
                  <polygon
                    points={radarPointsString}
                    className="fill-saju-accent/20 stroke-saju-accent stroke-[2.5]"
                    style={{ transition: 'all 1s ease-out' }}
                  />
                </svg>

                {/* Radar outer labels */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 -translate-y-4 text-[11px] font-bold font-mono text-saju-muted bg-saju-bright px-2 py-0.5 rounded-full border border-slate-800">목</div>
                <div className="absolute top-[28%] right-2 translate-x-3 text-[11px] font-bold font-mono text-saju-muted bg-saju-bright px-2 py-0.5 rounded-full border border-slate-800">화</div>
                <div className="absolute bottom-2 right-[18%] translate-y-3 text-[11px] font-bold font-mono text-saju-muted bg-saju-bright px-2 py-0.5 rounded-full border border-slate-800">토</div>
                <div className="absolute bottom-2 left-[18%] translate-y-3 text-[11px] font-bold font-mono text-saju-muted bg-saju-bright px-2 py-0.5 rounded-full border border-slate-800">금</div>
                <div className="absolute top-[28%] left-2 -translate-x-3 text-[11px] font-bold font-mono text-saju-muted bg-saju-bright px-2 py-0.5 rounded-full border border-slate-800">수</div>
              </div>
            </div>
          </div>

          {/* Card: Specialist Opinion with portrait */}
          <div className="glass-card rounded-2xl p-6 md:p-8 border-l-4 border-l-saju-secondary shadow-sm">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-shrink-0 relative">
                <div className="w-24 h-24 rounded-full bg-saju-bright flex items-center justify-center overflow-hidden border-2 border-saju-secondary shadow-md">
                  <img
                    alt="Senior Analyst"
                    className="object-cover w-full h-full"
                    referrerPolicy="no-referrer"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA05VerMIFzesHUjpa3yaBkJf5iTXl0p2VW6PSd6M5WYnTBzwNjkGIMgDc-nySiv7o8mZ_CJF5WtoAZDqxSvpcJuCUA-2JibSPDYwxNtAqKv8NgEVXtELgwRVnYq5MaH78PXe-_zfSvJlroQfYJNNnnkNQfc9nL6ARkPwxNTSA-J8oSaf1dv0o9nYjHPm5cnWISz4zoG6A5FbArR5khN5S1X8ULvijrEJL145_ClCLHO_QaKmpsKbmqaRIPYcGNg38bphPWGbIVBzXo"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-saju-secondary text-white px-2 py-0.5 rounded text-[9px] font-extrabold shadow-sm">
                  인증됨
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-lg font-bold text-saju-primary">전문 분석가 소견</h3>
                <p className="font-serif text-base font-semibold text-saju-secondary italic leading-relaxed">
                  &ldquo;38명의 전문가 그룹이 본 분석을 검증했으며, 전통적 논리와 95%의 일치율을 보입니다.&rdquo;
                </p>
                <p className="text-sm text-saju-muted leading-relaxed">
                  {data.expertView}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Side column right side */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Soul Architecture Mini widget */}
          <div className="glass-card rounded-2xl p-6 border-l-4 border-l-saju-primary shadow-sm space-y-3">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-saju-primary" />
              <h3 className="font-serif text-base font-bold text-saju-primary">
                Soul Architecture ({selectedMbti} x 사주)
              </h3>
            </div>
            <p className="text-xs text-saju-muted leading-relaxed">
              {data.soulInsight}
            </p>
          </div>

          {/* Card: Authority Citation */}
          <div className="glass-card rounded-2xl p-6 relative overflow-hidden group shadow-sm">
            <div className="absolute top-2 right-2 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <BookOpen className="w-16 h-16 text-saju-primary" />
            </div>
            <span className="font-mono text-[9px] text-saju-accent font-bold mb-3 block tracking-[0.15em]">
              CITATION_RAG.01
            </span>
            <h3 className="font-serif text-base font-bold text-saju-primary mb-2">권위 문헌 인용</h3>
            <p className="text-xs text-saju-muted leading-relaxed mb-4">
              정종 명리와 RAG 기반 한계 해석을 위해 고려서화 및 <span className="font-bold text-saju-primary">&lsquo;적천수(Jeokcheonsoo)&rsquo;</span> (통신론)에서 문헌 정보를 대조하였습니다.
            </p>
            <div className="p-3 bg-saju-bg rounded-xl border border-saju-dim/10">
              <p className="font-mono text-[9px] text-saju-primary font-bold mb-1">참고 고전 구절:</p>
              <p className="text-xxs font-serif italic text-saju-muted leading-relaxed">
                &ldquo;균형이란 에너지가 없는 상태가 아니라, 대립하는 힘들의 조화다. 화(火)가 절정에 달할 때 수(水)가 이를 보듬어야 번성의 길이 열린다.&rdquo;
              </p>
            </div>
          </div>

          {/* Score card with PDF Download flow */}
          <div className="bg-gradient-to-br from-[#161921] to-[#1E293B] text-slate-200 border border-slate-800 rounded-2xl p-6 shadow-md relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h4 className="font-serif text-lg font-bold text-saju-secondary">운명 정렬도</h4>
                <p className="text-[10px] font-mono text-slate-400">종합 정렬도 v4.2</p>
              </div>
              <Shield className="w-5 h-5 text-saju-secondary" />
            </div>

            <div className="flex flex-col items-center py-2">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle
                    className="text-white/5"
                    cx="56"
                    cy="56"
                    fill="transparent"
                    r="48"
                    stroke="currentColor"
                    strokeWidth="6"
                  ></circle>
                  <circle
                    className="text-saju-secondary"
                    cx="56"
                    cy="56"
                    fill="transparent"
                    r="48"
                    stroke="currentColor"
                    strokeDasharray={301.6}
                    strokeDashoffset={301.6 - (301.6 * data.alignmentScore) / 100}
                    strokeLinecap="round"
                    strokeWidth="6"
                  ></circle>
                </svg>
                <span className="font-mono text-3xl font-bold text-white">
                  {data.alignmentScore}
                </span>
              </div>
              <p className="mt-4 text-xs text-center text-slate-300 leading-relaxed max-w-[200px]">
                당신의 MBTI 조화 지표는 무형 천명과 <span className="text-saju-secondary font-bold">상위 5%</span> 수준의 완벽한 상생 정렬도를 상징합니다.
              </p>
            </div>

            <button className="w-full mt-6 py-3 bg-indigo-600 hover:bg-slate-800 text-white border border-indigo-500/25 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 shadow-md">
              <Download className="w-3.5 h-3.5" /> PDF 리포트 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* Decorative decorative footer */}
      <div className="mt-12 glass-card rounded-2xl overflow-hidden h-28 relative flex items-center px-8 shadow-sm">
        <div className="absolute inset-0 bg-gradient-to-r from-saju-accent/10 to-transparent"></div>
        <div className="z-10 space-y-1">
          <p className="font-mono text-[9px] text-saju-accent font-bold tracking-[0.2em] uppercase">패턴 인식 및 신호 부호화</p>
          <p className="font-serif text-sm font-bold text-saju-primary">무질서한 우주의 흐름 속에서 정렬된 나만의 주파수를 각인합니다.</p>
        </div>
      </div>

      {/* Navigation Layout - active is 'report', using exact <div> as requested by Navigation Spec */}
      <nav className="fixed bottom-0 left-0 w-full h-20 flex justify-around items-center px-4 pb-safe bg-saju-bright/90 backdrop-blur-2xl border-t border-slate-800 z-50 rounded-t-xl shadow-[0_-4px_24px_rgba(0,0,0,0.4)]">
        <div
          onClick={() => onNavigate('dashboard')}
          className="flex flex-col items-center justify-center text-saju-muted hover:text-saju-secondary transition-all duration-200 cursor-pointer"
        >
          <span className="material-symbols-outlined text-md">dashboard</span>
          <span className="font-sans text-[11px] mt-0.5">대시보드</span>
        </div>
        <div
          className="flex flex-col items-center justify-center bg-saju-secondary/15 text-saju-secondary font-extrabold rounded-full px-5 py-1.5 transition-all duration-300"
        >
          <span className="material-symbols-outlined text-md">analytics</span>
          <span className="font-sans text-[11px] mt-0.5">리포트</span>
        </div>
        <div
          onClick={() => onNavigate('diary')}
          className="flex flex-col items-center justify-center text-saju-muted hover:text-saju-secondary transition-all duration-200 cursor-pointer"
        >
          <span className="material-symbols-outlined text-md">auto_stories</span>
          <span className="font-sans text-[11px] mt-0.5">다이어리</span>
        </div>
        <div
          onClick={() => onNavigate('chatbot')}
          className="flex flex-col items-center justify-center text-saju-muted hover:text-saju-secondary transition-all duration-200 cursor-pointer"
        >
          <span className="material-symbols-outlined text-md">psychology_alt</span>
          <span className="font-sans text-[11px] mt-0.5">상담</span>
        </div>
      </nav>
    </div>
  );
}

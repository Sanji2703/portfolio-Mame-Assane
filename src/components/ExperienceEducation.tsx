import React, { useState } from 'react';
import { EDUCATION_DATA, EXPERIENCES_DATA } from '../data/portfolioData';

export const ExperienceEducation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'formation' | 'experiences'>('formation');

  return (
    <section id="parcours" className="py-24 lg:py-36 border-b border-[#20201E] bg-[#F3EFE5]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header & Progressive Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 pb-8 border-b border-[#20201E]">
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#702D3A] font-semibold">
              04. Formation &amp; Expériences
            </div>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-bold text-[#20201E] leading-tight text-balance">
              Parcours universitaire &amp; responsabilités de terrain
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#20201E]/75">
              Basculez entre ma double formation académique et mes expériences pratiques.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('formation')}
              className={`px-5 py-2.5 text-xs font-mono uppercase tracking-wider font-semibold border border-[#20201E] transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'formation'
                  ? 'bg-[#20201E] text-[#F3EFE5]'
                  : 'bg-[#F3EFE5] text-[#20201E] hover:bg-[#EAE4D7]'
              }`}
            >
              Formation ({EDUCATION_DATA.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('experiences')}
              className={`px-5 py-2.5 text-xs font-mono uppercase tracking-wider font-semibold border border-[#20201E] transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'experiences'
                  ? 'bg-[#702D3A] text-[#F3EFE5] border-[#702D3A]'
                  : 'bg-[#F3EFE5] text-[#20201E] hover:bg-[#EAE4D7]'
              }`}
            >
              Expériences ({EXPERIENCES_DATA.length})
            </button>
          </div>
        </div>

        {/* Progressive View: Formation vs Expériences */}
        {activeTab === 'formation' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* 1. UN-CHK SIMAC (5 cols, Bordeaux Accent Block) */}
            <article className="lg:col-span-5 border border-[#20201E] bg-[#702D3A] text-[#F3EFE5] p-8 sm:p-10 flex flex-col justify-between min-h-[300px]">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#F3EFE5]/80">
                  <span className="text-[#D66B3D] font-semibold">01 · {EDUCATION_DATA[0].period}</span>
                  <span>{EDUCATION_DATA[0].location}</span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
                  {EDUCATION_DATA[0].degree}
                </h3>
                <div className="text-xs sm:text-sm font-mono text-[#F3EFE5]/85">
                  {EDUCATION_DATA[0].institution}
                </div>
              </div>
              <p className="mt-6 pt-5 border-t border-[#F3EFE5]/20 text-sm text-[#F3EFE5]/85 leading-relaxed">
                {EDUCATION_DATA[0].description}
              </p>
            </article>

            {/* 2. EMIA SID (7 cols, Wide Paper Block with Enseignements Clés) */}
            <article className="lg:col-span-7 border border-[#20201E] bg-[#EAE4D7] text-[#20201E] p-8 sm:p-10 flex flex-col justify-between min-h-[300px]">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#702D3A]">
                  <span className="font-semibold">02 · {EDUCATION_DATA[1].period}</span>
                  <span className="text-[#20201E]/70">{EDUCATION_DATA[1].location}</span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
                  {EDUCATION_DATA[1].degree}
                </h3>
                <div className="text-xs sm:text-sm font-mono font-semibold text-[#702D3A]">
                  {EDUCATION_DATA[1].institution}
                </div>
                <p className="text-sm sm:text-base text-[#20201E]/85 leading-relaxed">
                  {EDUCATION_DATA[1].description}
                </p>
              </div>

              {EDUCATION_DATA[1].keyCourses && (
                <div className="mt-6 pt-5 border-t border-[#20201E]/25">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-[#702D3A] font-semibold mb-1.5">
                    Enseignements clés
                  </div>
                  <p className="text-xs sm:text-sm text-[#20201E]/85 leading-relaxed">
                    {EDUCATION_DATA[1].keyCourses}
                  </p>
                </div>
              )}
            </article>

            {/* 3. Baccalauréat Série S2 (12 cols, Crisp Horizontal Strip) */}
            <article className="lg:col-span-12 border border-[#20201E] bg-[#F3EFE5] p-7 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-mono text-[#702D3A] font-semibold">
                  03 · {EDUCATION_DATA[2].period} · {EDUCATION_DATA[2].location}
                </div>
                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#20201E]">
                  {EDUCATION_DATA[2].degree}
                </h3>
              </div>
              <div className="text-xs sm:text-sm font-mono text-[#20201E]/80 md:text-right">
                {EDUCATION_DATA[2].institution}
              </div>
            </article>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Experience 01 (7 cols) */}
            <article className="lg:col-span-7 border border-[#20201E] bg-[#EAE4D7] p-8 sm:p-10 flex flex-col justify-between min-h-[300px]">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#702D3A]">
                  <span className="font-semibold">01 · {EXPERIENCES_DATA[0].period}</span>
                  <span>{EXPERIENCES_DATA[0].organization}</span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#20201E] leading-snug">
                  {EXPERIENCES_DATA[0].role}
                </h3>
              </div>

              <ul className="mt-6 pt-5 border-t border-[#20201E]/25 space-y-3 text-sm text-[#20201E]/85">
                {EXPERIENCES_DATA[0].missions.map((mission, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#D66B3D] shrink-0">→</span>
                    <span className="leading-relaxed">{mission}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Experience 02 (5 cols) */}
            <article className="lg:col-span-5 border border-[#20201E] bg-[#F3EFE5] p-8 sm:p-10 flex flex-col justify-between min-h-[300px]">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#D66B3D] font-semibold">
                  <span>02 · {EXPERIENCES_DATA[1].period}</span>
                  <span className="text-[#20201E]/65">Dakar</span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#20201E] leading-snug">
                  {EXPERIENCES_DATA[1].role}
                </h3>
              </div>

              <ul className="mt-6 pt-5 border-t border-[#B8B1A5] space-y-3 text-sm text-[#20201E]/85">
                {EXPERIENCES_DATA[1].missions.map((mission, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#702D3A] shrink-0">→</span>
                    <span className="leading-relaxed">{mission}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        )}
      </div>
    </section>
  );
};

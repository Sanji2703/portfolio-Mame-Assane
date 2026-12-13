import React, { useState } from 'react';
import { CV_SKILLS, PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUpRight } from 'lucide-react';

export const Skills: React.FC = () => {
  const [activeSkillId, setActiveSkillId] = useState<string>(CV_SKILLS[0].id);
  const activeSkill = CV_SKILLS.find((s) => s.id === activeSkillId) || CV_SKILLS[0];

  return (
    <section id="competences" className="py-24 lg:py-36 border-b border-[#20201E] bg-[#EAE4D7]/55">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Spacious Header */}
        <div className="max-w-2xl mb-14">
          <div className="text-xs font-mono uppercase tracking-widest text-[#702D3A] font-semibold">
            02. Compétences Techniques &amp; Langues
          </div>
          <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-bold text-[#20201E] leading-tight text-balance">
            Savoir-faire analytiques, programmation &amp; systèmes
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#20201E]/75">
            Cliquez sur un bloc géométrique pour consulter le détail exact issu de mon CV.
          </p>
        </div>

        {/* Modular Asymmetric Grid (7 cols) + Focused Reading Stage (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left 7 Columns: Asymmetric Squares & Rectangles */}
          <div className="lg:col-span-7 grid grid-cols-6 gap-4">
            {/* 01: Analyse & Décisionnel (3 cols) */}
            <button
              type="button"
              onClick={() => setActiveSkillId(CV_SKILLS[0].id)}
              className={`col-span-6 sm:col-span-3 p-6 border border-[#20201E] text-left flex flex-col justify-between min-h-[175px] transition-colors cursor-pointer ${
                activeSkillId === CV_SKILLS[0].id
                  ? 'bg-[#702D3A] text-[#F3EFE5]'
                  : 'bg-[#F3EFE5] text-[#20201E] hover:bg-[#EAE4D7]'
              }`}
            >
              <div className="flex items-center justify-between w-full text-xs font-mono">
                <span className={activeSkillId === CV_SKILLS[0].id ? 'text-[#D66B3D]' : 'text-[#702D3A]'}>
                  01
                </span>
                <ArrowUpRight className="w-4 h-4 opacity-75" />
              </div>
              <div>
                <h3 className="font-editorial text-xl font-bold leading-snug">
                  {CV_SKILLS[0].shortTitle}
                </h3>
                <div className="mt-1 text-xs font-mono opacity-75">
                  Data · Statistiques · SQL · Excel
                </div>
              </div>
            </button>

            {/* 02: Programmation (3 cols) */}
            <button
              type="button"
              onClick={() => setActiveSkillId(CV_SKILLS[1].id)}
              className={`col-span-6 sm:col-span-3 p-6 border border-[#20201E] text-left flex flex-col justify-between min-h-[175px] transition-colors cursor-pointer ${
                activeSkillId === CV_SKILLS[1].id
                  ? 'bg-[#20201E] text-[#F3EFE5]'
                  : 'bg-[#F3EFE5] text-[#20201E] hover:bg-[#EAE4D7]'
              }`}
            >
              <div className="flex items-center justify-between w-full text-xs font-mono">
                <span className={activeSkillId === CV_SKILLS[1].id ? 'text-[#D66B3D]' : 'text-[#702D3A]'}>
                  02
                </span>
                <ArrowUpRight className="w-4 h-4 opacity-75" />
              </div>
              <div>
                <h3 className="font-editorial text-xl font-bold leading-snug">
                  {CV_SKILLS[1].shortTitle}
                </h3>
                <div className="mt-1 text-xs font-mono opacity-75">
                  Python · C/C++ · R · SQL · HTML/CSS
                </div>
              </div>
            </button>

            {/* 03: Systèmes d'exploitation (Square-ish 2 cols on desktop) */}
            <button
              type="button"
              onClick={() => setActiveSkillId(CV_SKILLS[2].id)}
              className={`col-span-6 sm:col-span-2 p-6 border border-[#20201E] text-left flex flex-col justify-between min-h-[175px] transition-colors cursor-pointer ${
                activeSkillId === CV_SKILLS[2].id
                  ? 'bg-[#D66B3D] text-[#F3EFE5]'
                  : 'bg-[#EAE4D7] text-[#20201E] hover:bg-[#F3EFE5]'
              }`}
            >
              <div className="flex items-center justify-between w-full text-xs font-mono">
                <span>03</span>
                <ArrowUpRight className="w-4 h-4 opacity-75" />
              </div>
              <div>
                <h3 className="font-editorial text-xl font-bold leading-snug">
                  {CV_SKILLS[2].shortTitle}
                </h3>
                <div className="mt-1 text-xs font-mono opacity-80">Windows · Linux</div>
              </div>
            </button>

            {/* 04: Outils (4 cols rectangle) */}
            <button
              type="button"
              onClick={() => setActiveSkillId(CV_SKILLS[3].id)}
              className={`col-span-6 sm:col-span-4 p-6 border border-[#20201E] text-left flex flex-col justify-between min-h-[175px] transition-colors cursor-pointer ${
                activeSkillId === CV_SKILLS[3].id
                  ? 'bg-[#20201E] text-[#F3EFE5]'
                  : 'bg-[#F3EFE5] text-[#20201E] hover:bg-[#EAE4D7]'
              }`}
            >
              <div className="flex items-center justify-between w-full text-xs font-mono">
                <span className={activeSkillId === CV_SKILLS[3].id ? 'text-[#D66B3D]' : 'text-[#702D3A]'}>
                  04
                </span>
                <ArrowUpRight className="w-4 h-4 opacity-75" />
              </div>
              <div>
                <h3 className="font-editorial text-xl font-bold leading-snug">
                  {CV_SKILLS[3].shortTitle}
                </h3>
                <div className="mt-1 text-xs font-mono opacity-75">
                  Git · GitHub · Netlify · Microsoft Office · Google AI Studio
                </div>
              </div>
            </button>

            {/* Languages Clean Strip (6 cols) */}
            <div className="col-span-6 border border-[#20201E] bg-[#F3EFE5] px-6 py-5 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#702D3A] font-semibold">
                Langues
              </span>
              <div className="flex flex-wrap items-center gap-6 text-sm">
                {PERSONAL_INFO.languages.map((lang) => (
                  <div key={lang.name} className="flex items-baseline gap-2">
                    <span className="font-bold text-[#20201E]">{lang.name}</span>
                    <span className="font-mono text-xs text-[#702D3A]">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Single Uncrowded Detail Panel */}
          <div className="lg:col-span-5 border border-[#20201E] bg-[#F3EFE5] p-8 lg:p-10 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#B8B1A5] pb-4">
                <span className="text-xs font-mono uppercase tracking-widest text-[#702D3A] font-semibold">
                  Rubrique {activeSkill.index} / 04
                </span>
                <span className="text-xs font-mono text-[#20201E]/60">CV Technique</span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#20201E] leading-snug">
                {activeSkill.title}
              </h3>

              <p className="text-sm sm:text-base text-[#20201E]/85 leading-relaxed">
                {activeSkill.summaryText}
              </p>

              <ul className="pt-4 border-t border-[#B8B1A5] space-y-3 text-sm text-[#20201E]/85">
                {activeSkill.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono font-bold text-[#D66B3D] shrink-0">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-[#B8B1A5]/60 text-[11px] font-mono text-[#20201E]/60">
              Intitulé et contenu conformes au Curriculum Vitae actualisé
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

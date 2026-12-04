import {useState} from 'react';
import {ArrowRight, Check} from 'lucide-react';
import {COURSE_PROGRAMS, type CourseProgram} from '../data/siteConfig';
import {Reveal} from './Reveal';

interface ProgramsSectionProps {
  onSelectProgramForForm: (programTitle: string) => void;
}

export function ProgramsSection({onSelectProgramForForm}: ProgramsSectionProps) {
  const [activeId, setActiveId] = useState<CourseProgram['id']>('yks');

  const activeProgram =
    COURSE_PROGRAMS.find((program) => program.id === activeId) ??
    COURSE_PROGRAMS[0];

  return (
    <section id="programlar" className="py-16 lg:py-24 bg-white border-y border-slate-200">
      <Reveal className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-hot">Eğitim Programları</p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Sınıf Düzeyinize Göre Planlanmış Hazırlık Grupları
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Kurs programları"
            className="flex flex-wrap items-center gap-2"
          >
            {COURSE_PROGRAMS.map((program) => {
              const isSelected = program.id === activeId;
              return (
                <button
                  key={program.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(program.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 ${
                    isSelected
                      ? 'bg-slate-950 text-white border-slate-950'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-slate-950'
                  }`}
                >
                  {program.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Program Detail Panel */}
        <div
          role="tabpanel"
          className="bg-[#FAFBFD] border border-slate-200 rounded-xl p-6 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-medium text-slate-500">
                  {activeProgram.targetGroup}
                </p>
                <h3 className="font-display text-2xl lg:text-3xl font-bold text-slate-900">
                  {activeProgram.title}
                </h3>
                <p className="text-base text-slate-600 leading-relaxed pt-1">
                  {activeProgram.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-200">
                <div className="pt-4">
                  <div className="text-xs text-slate-500">Haftalık Yoğunluk</div>
                  <div className="font-display text-sm font-semibold text-slate-900 mt-1 tabular-nums">
                    {activeProgram.weeklyHours}
                  </div>
                </div>
                <div className="pt-4">
                  <div className="text-xs text-slate-500">Sınıf Mevcudu</div>
                  <div className="font-display text-sm font-semibold text-slate-900 mt-1 tabular-nums">
                    {activeProgram.classSize}
                  </div>
                </div>
                <div className="pt-4">
                  <div className="text-xs text-slate-500">Ölçme &amp; Değerlendirme</div>
                  <div className="font-display text-sm font-semibold text-slate-900 mt-1">
                    {activeProgram.examFrequency}
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSelectProgramForForm(activeProgram.tabLabel)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-950 bg-accent hover:bg-accent-dark rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
                >
                  {activeProgram.tabLabel} İçin Ön Kayıt Oluştur
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-slate-200 lg:pl-10">
              <div>
                <h4 className="font-display text-sm font-semibold text-slate-900 mb-3">
                  Program İşleyişi
                </h4>
                <ul className="space-y-2.5">
                  {activeProgram.curriculumPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-600"
                    >
                      <Check className="w-4 h-4 text-hot shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-slate-200">
                <h4 className="font-display text-sm font-semibold text-slate-900 mb-3">
                  Programa Dahil Kaynak ve Hizmetler
                </h4>
                <ul className="space-y-2">
                  {activeProgram.includedMaterials.map((material) => (
                    <li
                      key={material}
                      className="text-sm text-slate-600 flex items-start gap-2"
                    >
                      <span className="text-slate-400 select-none" aria-hidden="true">
                        ·
                      </span>
                      <span>{material}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

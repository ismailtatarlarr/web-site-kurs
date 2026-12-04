import {useState} from 'react';
import {Layers} from 'lucide-react';
import {EDUCATION_PILLARS} from '../data/siteConfig';
import {Reveal} from './Reveal';

function PillarImage({src, alt, title}: {src: string; alt: string; title: string}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="aspect-[4/3] w-full rounded-lg border border-slate-200 bg-slate-100 flex flex-col items-center justify-center p-6 text-center">
        <Layers className="w-8 h-8 text-slate-400 mb-2" />
        <span className="text-sm font-medium text-slate-600">{title}</span>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export function EducationModelSection() {
  return (
    <section id="egitim-modeli" className="py-16 lg:py-24 bg-[#FAFBFD]">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="max-w-2xl space-y-3 mb-12">
          <p className="text-sm font-medium text-hot">Eğitim Modelimiz</p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            Standart Dershaneciliğin Ötesinde Ölçülebilir Takip Sistemi
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Her öğrencinin öğrenme hızı ve konu eksikleri farklıdır. Ders,
            etüt, deneme analizi ve dijital veli takibini tek çatı altında
            birleştiriyoruz.
          </p>
        </Reveal>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {EDUCATION_PILLARS.map((pillar, i) => (
            <Reveal
              key={pillar.number}
              delay={(i % 2) * 0.12}
              className={pillar.spanWide ? 'lg:col-span-2' : 'lg:col-span-1'}
            >
            <article
              className="h-full bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 flex flex-col justify-between gap-6"
            >
              <div
                className={`grid gap-6 ${
                  pillar.spanWide && pillar.image
                    ? 'grid-cols-1 md:grid-cols-2 items-center'
                    : 'grid-cols-1'
                }`}
              >
                <div className="space-y-3">
                  <div className="font-display text-sm font-semibold text-hot tabular-nums">
                    {pillar.number}
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                {pillar.image && (
                  <PillarImage
                    src={pillar.image}
                    alt={pillar.imageAlt ?? pillar.title}
                    title={pillar.title}
                  />
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 text-xs font-medium text-slate-500">
                {pillar.metric}
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

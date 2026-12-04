import {PLACEMENT_STATS} from '../data/siteConfig';
import {Reveal} from './Reveal';
import {TestimonialSlider} from './TestimonialSlider';

export function ResultsAndStoriesSection() {
  return (
    <section id="basarilar" className="py-16 lg:py-24 bg-[#FAFBFD]">
      <div className="max-w-6xl mx-auto px-6 space-y-12">
        {/* Quantitative Outcomes Adjacent to Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal className="lg:col-span-5 space-y-3">
            <p className="text-sm font-medium text-hot">Ölçülebilir Başarı</p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Sınav Dönemi Yerleştirme Sonuçları
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Düzenli deneme analizi ve eksik kapatma çalışmaları ile
              öğrencilerin yıl içindeki net gelişimi takip edilir.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70">
                  <th className="py-3.5 px-5 text-xs font-semibold text-slate-500">
                    Alan / Hedef Grup
                  </th>
                  <th className="py-3.5 px-5 text-xs font-semibold text-slate-500">
                    Dönem
                  </th>
                  <th className="py-3.5 px-5 text-xs font-semibold text-slate-500 text-right">
                    Yerleşim Sonucu
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {PLACEMENT_STATS.map((row) => (
                  <tr key={row.category} className="hover:bg-slate-50/50">
                    <td className="py-3.5 px-5 font-medium text-slate-900">
                      {row.category}
                    </td>
                    <td className="py-3.5 px-5 text-slate-500">{row.period}</td>
                    <td className="py-3.5 px-5 font-display font-semibold text-hot text-right tabular-nums">
                      {row.count}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>

        {/* Attributable Testimonials */}
        <Reveal>
          <TestimonialSlider />
        </Reveal>
      </div>
    </section>
  );
}

import {MapPin, Phone, Clock} from 'lucide-react';
import {BRANCHES} from '../data/siteConfig';
import {Reveal} from './Reveal';

interface BranchesSectionProps {
  onSelectBranchForForm: (branchName: string) => void;
}

export function BranchesSection({onSelectBranchForForm}: BranchesSectionProps) {
  return (
    <section id="subeler" className="py-16 lg:py-24 bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="space-y-3 max-w-xl mb-10">
          <p className="text-sm font-medium text-hot">Şubemiz</p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 text-balance">
            Bize Ulaşın, Merkezimizi Ziyaret Edin
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BRANCHES.map((branch, i) => (
            <Reveal key={branch.id} delay={(i % 3) * 0.1} className="h-full">
            <article
              className="h-full bg-[#FAFBFD] border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="text-xs font-medium text-slate-500">
                  {branch.city} <span aria-hidden="true">·</span> {branch.district}
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {branch.name}
                </h3>

                <div className="space-y-2 text-sm text-slate-600 pt-1">
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{branch.address}</span>
                  </p>
                  <p className="flex items-center gap-2 tabular-nums">
                    <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                    <a
                      href={`tel:${branch.phone.replace(/[^\d+]/g, '')}`}
                      className="hover:text-hot hover:underline"
                    >
                      {branch.phone}
                    </a>
                  </p>
                  <p className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span className="text-xs leading-relaxed">{branch.hours}</span>
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500 truncate">
                  {branch.programs.join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectBranchForForm(branch.name)}
                  className="text-xs font-semibold text-hot hover:text-slate-950 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 rounded-sm"
                >
                  Ön Kayıt Oluştur
                </button>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

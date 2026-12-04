import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {TESTIMONIALS} from '../data/siteConfig';

export function TestimonialSlider() {
  const [[index, dir], setPage] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const count = TESTIMONIALS.length;

  const go = (step: number) =>
    setPage(([i]) => [(i + step + count) % count, step]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => go(1), 6000);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  const item = TESTIMONIALS[index];

  return (
    <div
      className="space-y-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative overflow-hidden rounded-3xl bg-mist">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.blockquote
            key={item.id}
            custom={dir}
            initial={{opacity: 0, x: dir * 80}}
            animate={{opacity: 1, x: 0}}
            exit={{opacity: 0, x: dir * -80}}
            transition={{duration: 0.35, ease: 'easeOut'}}
            className="p-8 lg:p-12 flex flex-col gap-6 min-h-[260px] justify-between"
          >
            <span className="self-start px-3 py-1 text-[11px] font-bold text-white bg-hot rounded-full">
              {item.achievement}
            </span>
            <p className="text-lg lg:text-2xl font-medium text-slate-800 leading-relaxed">
              “{item.quote}”
            </p>
            <footer className="space-y-1">
              <div className="font-display text-base font-bold text-slate-950">{item.name}</div>
              <div className="text-sm text-slate-500">{item.role}</div>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-2" role="tablist" aria-label="Yorumlar">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`${i + 1}. yorum`}
              onClick={() => setPage([i, i > index ? 1 : -1])}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                i === index ? 'w-8 bg-slate-950' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Önceki yorum"
            onClick={() => go(-1)}
            className="w-10 h-10 rounded-full border border-slate-300 hover:border-slate-950 flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Sonraki yorum"
            onClick={() => go(1)}
            className="w-10 h-10 rounded-full bg-slate-950 text-white hover:bg-slate-800 flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

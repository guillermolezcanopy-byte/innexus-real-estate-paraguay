
import React from 'react';
import { STATS } from '../constants';
import { useLanguage } from '../context/LanguageContext';
import FadeIn from './ui/FadeIn';

const Stats: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="bg-black py-24 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {STATS.map((stat, idx) => {
            const keys = ['acompanamiento', 'businessDev', 'aliados'];
            const suffix = idx === 0 ? '%' : t(`stats.${idx === 1 ? 'years' : 'countries'}`);
            return (
              <FadeIn key={idx} delay={idx * 0.1} direction="up" className="p-8 rounded-2xl bg-white/5 border border-white/5">
                <p className="text-xs tracking-widest text-yellow-500 mb-4 uppercase">{t(`stats.${keys[idx]}`)}</p>
                <div className="text-5xl lg:text-6xl font-bold text-white tracking-tighter">
                  {stat.prefix}{stat.value}{suffix}
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;

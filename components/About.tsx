
import React from 'react';
import { Award, Briefcase, Globe, Target } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import FadeIn from './ui/FadeIn';

const About: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section id="acerca" className="bg-black py-24 px-4">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
        <FadeIn direction="right" className="lg:w-1/2 relative">
          <div className="aspect-[4/5] bg-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://lh3.googleusercontent.com/d/1RUzkrPNGzVBorfFEwbv6Z-Cltr5fNz4M" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              alt="Melissa Rojas"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 bg-yellow-600 p-8 rounded-2xl text-white shadow-2xl hidden md:block">
            <p className="text-4xl font-black mb-1">+8</p>
            <p className="text-[10px] uppercase font-bold tracking-widest">{t('about.yearsText')}</p>
          </div>
        </FadeIn>
        <FadeIn direction="left" className="lg:w-1/2 space-y-6">
          <h3 className="text-yellow-500 font-bold tracking-[0.4em] uppercase text-xs">{t('about.badge')}</h3>
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter">Melissa Rojas</h2>
          
          <div className="space-y-6 pt-4">
            <p className="text-gray-300 text-lg font-light leading-relaxed">
              {t('about.p1')}
            </p>
            <p className="text-gray-400 text-base font-light leading-relaxed">
              {t('about.p2')}
            </p>
            <p className="text-gray-400 text-base font-light leading-relaxed">
              {t('about.p3')}
            </p>
            <div className="bg-zinc-900/50 p-6 rounded-2xl border-l-4 border-yellow-600 my-8">
              <p className="text-gray-300 text-lg font-light leading-relaxed italic">
                {t('about.quote')}
              </p>
            </div>
            <p className="text-gray-400 text-base font-light leading-relaxed">
              {t('about.p4')}
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default About;

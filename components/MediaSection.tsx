
import React from 'react';
import { Youtube, Mic, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import FadeIn from './ui/FadeIn';

const MediaSection: React.FC = () => {
  const { t } = useLanguage();
  const mediaItems = [
    {
      title: t('media.items.guide'),
      type: "YouTube",
      thumbnail: "https://img.youtube.com/vi/KUJtXF8axoc/maxresdefault.jpg",
      icon: <Youtube className="text-red-600" size={20} />,
      link: "https://youtu.be/KUJtXF8axoc?si=VB-3OvIjA-f08wTq"
    },
    {
      title: t('media.items.boom'),
      type: "Podcast",
      thumbnail: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=1000",
      icon: <Mic className="text-yellow-500" size={20} />
    },
    {
      title: t('media.items.interview'),
      type: "YouTube",
      thumbnail: "https://img.youtube.com/vi/cOP9fmPddHs/maxresdefault.jpg",
      icon: <Youtube className="text-red-600" size={20} />,
      link: "https://youtu.be/cOP9fmPddHs?si=1a70HLe5X666U-4Y"
    }
  ];

  return (
    <section className="bg-black py-24 px-4 border-b border-white/5">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-16 space-y-4">
          <h3 className="text-yellow-500 font-bold tracking-[0.4em] uppercase text-xs">{t('media.subtitle')}</h3>
          <h2 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">
            {t('media.title1')} <span className="gold-gradient-text">{t('media.title2')}</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-light">
            {t('media.desc')}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mediaItems.map((item, idx) => {
            const CardContent = (
              <>
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={item.thumbnail} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center scale-90 group-hover:scale-100 transition-transform shadow-2xl">
                      <Play fill="white" className="text-white ml-1" size={24} />
                    </div>
                  </div>
                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                    {item.icon}
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white">{item.type}</span>
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-bold text-white leading-tight group-hover:text-yellow-500 transition-colors">
                    {item.title}
                  </h4>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                      {item.link ? t('media.watchNow') : t('media.comingSoon')}
                    </span>
                    <div className="h-px flex-grow mx-4 bg-white/5" />
                  </div>
                </div>
              </>
            );

            return (
              <FadeIn key={idx} delay={idx * 0.15} className="h-full">
                {item.link ? (
                  <a 
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative bg-zinc-900 rounded-[2rem] overflow-hidden border border-white/5 hover:border-yellow-600/30 transition-all duration-500 h-full block cursor-pointer"
                  >
                    {CardContent}
                  </a>
                ) : (
                  <div className="group relative bg-zinc-900 rounded-[2rem] overflow-hidden border border-white/5 hover:border-yellow-600/30 transition-all duration-500 h-full">
                    {CardContent}
                  </div>
                )}
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.4} className="mt-16 text-center">
          <a 
            href="https://www.youtube.com/@melissarealestatepy" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-full transition-all uppercase tracking-widest text-xs font-bold"
          >
            <Youtube size={18} className="text-red-600" />
            <span>{t('media.subscribe')}</span>
          </a>
        </FadeIn>
      </div>
    </section>
  );
};

export default MediaSection;

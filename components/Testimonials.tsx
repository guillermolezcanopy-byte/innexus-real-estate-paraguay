
import React, { useRef } from 'react';
import { Star, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import FadeIn from './ui/FadeIn';

const GoogleG = () => (
  <svg viewBox="0 0 24 24" className="w-full h-full">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const Testimonials: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  const testimonials = [
    {
      name: "Elías M",
      role: t('testimonials.roles.elias'),
      image: "/testimonials/elias.jpg",
      text: t('testimonials.texts.elias'),
      rating: 5
    },
    {
      name: "Jessy Herelle",
      role: t('testimonials.roles.jessy'),
      image: "/testimonials/jessy.jpg",
      text: t('testimonials.texts.jessy'),
      rating: 5
    },
    {
      name: "Jesús Picazo",
      role: t('testimonials.roles.jesus'),
      image: "",
      text: t('testimonials.texts.jesus'),
      rating: 5
    },
    {
      name: "Brian Venth",
      role: t('testimonials.roles.brian'),
      image: "/testimonials/brian.png",
      text: t('testimonials.texts.brian'),
      rating: 5
    },
    {
      name: "Francois",
      role: t('testimonials.roles.francois'),
      image: "/testimonials/francois.png",
      text: t('testimonials.texts.francois'),
      rating: 5
    },
    {
      name: "Christy Morrell",
      role: t('testimonials.roles.christy'),
      image: "/testimonials/christy.png",
      text: t('testimonials.texts.christy'),
      rating: 5
    },
    {
      name: "Marco van Aggele",
      role: t('testimonials.roles.marco_van'),
      image: "/testimonials/marco_van.png",
      text: t('testimonials.texts.marco_van'),
      rating: 5
    },
    {
      name: "Marco Mesina",
      role: t('testimonials.roles.marco_mesina'),
      image: "/testimonials/marco_mesina.png",
      text: t('testimonials.texts.marco_mesina'),
      rating: 5
    },
    {
      name: "Nico Nagelin",
      role: t('testimonials.roles.nico'),
      image: "/testimonials/nico.png",
      text: t('testimonials.texts.nico'),
      rating: 5
    }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="testimonios" className="bg-zinc-950 py-24 px-4 border-b border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-16 space-y-4">
          <h3 className="text-yellow-500 font-bold tracking-[0.4em] uppercase text-xs">{t('testimonials.community')}</h3>
          <h2 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">
            {t('testimonials.title1')} <span className="gold-gradient-text">{t('testimonials.title2')}</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.2} className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8 bg-zinc-900/50 p-8 rounded-[2.5rem] border border-white/5 backdrop-blur-sm">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-white mb-2">
              {t('testimonials.excellent')}
            </h2>
            <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" stroke="none" />)}
              </div>
            </div>
            <span className="text-sm text-gray-500 font-medium tracking-wide">{t('testimonials.basedOn')}</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-full border border-white/10 hover:bg-white/5 transition-all text-gray-400 hover:text-white"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-full border border-white/10 hover:bg-white/5 transition-all text-gray-400 hover:text-white"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div
            ref={scrollRef}
          className="flex overflow-x-auto gap-8 pb-12 snap-x snap-mandatory hide-scrollbar cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {testimonials.map((item, i) => (
            <div
              key={i}
              className="flex-none w-[90%] md:w-[450px] snap-center"
            >
              <div className="bg-black p-10 rounded-[2.5rem] border border-white/5 hover:border-yellow-600/30 transition-all duration-500 relative flex flex-col h-full group">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-5">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-yellow-600 to-transparent">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full rounded-full bg-zinc-800 flex items-center justify-center">
                            <span className="text-xl font-bold text-gray-400 uppercase">{item.name.charAt(0)}</span>
                          </div>
                        )}
                      </div>
                      <div className="absolute -bottom-1 -right-1 bg-zinc-900 rounded-full p-1.5 shadow-xl w-7 h-7 flex items-center justify-center border border-white/10">
                        <GoogleG />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h5 className="font-bold text-white text-lg tracking-tight">{item.name}</h5>
                        <CheckCircle size={14} className="text-blue-500" fill="currentColor" />
                      </div>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">{item.role}</p>
                    </div>
                  </div>
                  <div className="text-yellow-600/10 group-hover:text-yellow-600/20 transition-colors">
                    <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                  </div>
                </div>

                <div className="flex text-yellow-500 mb-6 gap-1">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" stroke="none" />
                  ))}
                </div>

                <div className="flex-grow">
                  <p className="text-gray-400 text-base leading-relaxed mb-8 font-light italic">
                    "{item.text}"
                  </p>
                </div>

                <div className="pt-6 border-t border-white/5 mt-auto">
                  <button className="text-white text-[11px] font-bold uppercase tracking-widest hover:text-yellow-500 transition-colors flex items-center gap-2">
                    {t('testimonials.readMore')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        </FadeIn>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-600/5 blur-[150px] rounded-full pointer-events-none" />
    </section>
  );
};

export default Testimonials;


import React, { useState, useEffect } from 'react';
import { ChevronRight, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HERO_SLIDES } from '../constants';
import { useLanguage } from '../context/LanguageContext';
import FadeIn from './ui/FadeIn';
import Button from './ui/Button';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 scale-110' : 'opacity-0 scale-100'}`}
          style={{ transitionProperty: 'opacity, transform' }}
        >
          <img src={slide} className="w-full h-full object-cover" alt={`Slide ${index}`} />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/30 to-black/90" />
        </div>
      ))}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <div className="max-w-5xl space-y-8">
          <FadeIn delay={0.1}>
            <h2 className="text-xl md:text-2xl font-light tracking-[0.5em] text-yellow-500 uppercase mb-2">{t('hero.welcome')}</h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <h1 className="text-4xl md:text-7xl font-black tracking-tighter text-white uppercase leading-tight">
              {t('hero.title1')} <br />
              {t('hero.title2')} <br />
              <span className="gold-gradient-text">{t('hero.title3')} <br /> {t('hero.title4')}</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="pt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button href="#contacto" variant="primary">
                {t('hero.callToAction')}
              </Button>
              <Button href="/club-inversores" variant="outline" icon={<Users size={18} />}>
                {t('navbar.investorsClub')}
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Hero;

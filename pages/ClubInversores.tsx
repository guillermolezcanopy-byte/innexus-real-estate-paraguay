import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { TrendingUp, Shield, Users, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import GlowCard from '../components/ui/GlowCard';
import FadeIn from '../components/ui/FadeIn';

const ClubInversores: React.FC = () => {
  const { t } = useLanguage();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-yellow-600">
      <Helmet>
        <title>Club de Inversores | Innexus Real Estate</title>
        <meta name="description" content="Únete al exclusivo Club de Inversores de Innexus. Acceso privilegiado a oportunidades inmobiliarias de alta rentabilidad y seguridad jurídica en Paraguay." />
        <link rel="canonical" href="https://www.realestatecom.net/club-inversores" />
      </Helmet>
      <Navbar />
      
      <main className="pt-32 pb-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-8 max-w-5xl mx-auto">
            <FadeIn>
              <h3 className="text-yellow-500 font-bold tracking-[0.4em] uppercase text-xs">{t('club.badge')}</h3>
              <h1 className="text-6xl md:text-9xl font-black text-white uppercase tracking-tighter leading-none mt-4">
                {t('club.title1')} <br/><span className="gold-gradient-text">{t('club.title2')}</span>
              </h1>
            </FadeIn>
            
            <div className="space-y-12 pt-12">
              <FadeIn delay={0.2}>
                <p className="text-xl md:text-3xl font-bold text-white uppercase tracking-tight max-w-3xl mx-auto">
                  {t('club.subtitle')}
                </p>
              </FadeIn>
              
              <FadeIn delay={0.3}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left pt-8 border-t border-white/5">
                  <div className="space-y-6">
                    <p className="text-gray-400 text-lg font-light leading-relaxed">
                      {t('club.p1')}
                    </p>
                    <p className="text-gray-400 text-lg font-light leading-relaxed font-bold text-white">
                      {t('club.p2')}
                    </p>
                    <p className="text-gray-400 text-lg font-light leading-relaxed">
                      {t('club.p3')}
                    </p>
                  </div>
                  <div className="space-y-6">
                    <p className="text-gray-400 text-lg font-light leading-relaxed">
                      {t('club.p4')}
                    </p>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.4}>
                <div className="max-w-3xl mx-auto pt-12 border-t border-white/5">
                  <p className="text-gray-200 text-xl md:text-2xl font-light leading-relaxed italic">
                    {t('club.quote')}
                  </p>
                </div>
              </FadeIn>

              <div className="pt-8 text-center">
                <a href="https://walink.co/27vctw" target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-4 bg-yellow-600 hover:bg-yellow-500 text-white px-12 py-6 rounded-full transition-all font-bold uppercase tracking-widest text-sm shadow-[0_0_30px_rgba(202,138,4,0.3)] hover:scale-105">
                  <span>{t('club.cta')}</span>
                  <ArrowRight size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            <FadeIn delay={0.1}>
              <GlowCard className="h-full">
                <TrendingUp className="text-yellow-500 mb-6 group-hover:scale-110 transition-transform" size={40} />
                <h3 className="text-xl font-bold uppercase mb-4">{t('club.benefits.rentability.title')}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{t('club.benefits.rentability.desc')}</p>
              </GlowCard>
            </FadeIn>
            <FadeIn delay={0.2}>
              <GlowCard className="h-full">
                <Shield className="text-yellow-500 mb-6 group-hover:scale-110 transition-transform" size={40} />
                <h3 className="text-xl font-bold uppercase mb-4">{t('club.benefits.security.title')}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{t('club.benefits.security.desc')}</p>
              </GlowCard>
            </FadeIn>
            <FadeIn delay={0.3}>
              <GlowCard className="h-full">
                <Users className="text-yellow-500 mb-6 group-hover:scale-110 transition-transform" size={40} />
                <h3 className="text-xl font-bold uppercase mb-4">{t('club.benefits.community.title')}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{t('club.benefits.community.desc')}</p>
              </GlowCard>
            </FadeIn>
          </div>

          <div className="bg-zinc-900 rounded-[3rem] p-12 md:p-20 border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-yellow-600/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10 max-w-3xl">
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8">
                {t('club.footer.title1')} <span className="gold-gradient-text">{t('club.footer.title2')}</span> {t('club.footer.title3')}
              </h2>
              <p className="text-gray-400 text-lg mb-10 font-light">
                {t('club.footer.desc')}
              </p>
              <a href="https://walink.co/27vctw" target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-4 bg-yellow-600 hover:bg-yellow-500 text-white px-12 py-6 rounded-full transition-all font-bold uppercase tracking-widest text-xs">
                <span>{t('club.cta')}</span>
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ClubInversores;

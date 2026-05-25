import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Stats from '../components/Stats';
import ReferralProgram from '../components/ReferralProgram';
import Testimonials from '../components/Testimonials';
import LeadForm from '../components/LeadForm';
import MediaSection from '../components/MediaSection';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

const Home: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-black text-white selection:bg-yellow-600">
      <Helmet>
        <title>Innexus Real Estate | Inversiones Inmobiliarias en Paraguay</title>
        <meta name="description" content="Bienvenido a Innexus. Brindamos asesoramiento experto y soluciones a medida que impulsan el éxito de cada inversión inmobiliaria." />
        <link rel="canonical" href="https://www.realestatecom.net/" />
      </Helmet>
      <Navbar />
      <Hero />
      <section className="bg-black py-20 px-4 text-center border-b border-white/5">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          <h3 className="text-yellow-500 font-bold tracking-[0.4em] uppercase text-xs">{t('home.welcome')}</h3>
          <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">
            {t('home.headline1')} <br/><span className="gold-gradient-text">{t('home.headline2')}</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto italic">
            {t('home.subtitle')}
          </p>
        </div>
      </section>
      <About />
      <Stats />
      <ReferralProgram />
      <Testimonials />
      <MediaSection />
      <LeadForm />
      <Footer />
    </div>
  );
};

export default Home;

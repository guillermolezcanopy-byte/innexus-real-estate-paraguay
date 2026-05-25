import React, { useState } from 'react';
import { MapPin, TrendingUp, Users, DollarSign, Building } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import FadeIn from './ui/FadeIn';
import GlowCard from './ui/GlowCard';

const InvestmentZones: React.FC = () => {
  const { t } = useLanguage();
  const [activeZoneId, setActiveZoneId] = useState('eje');

  // As the translations object has the array, we get it via a raw cast or iterate
  // We'll create a local array to map over by reading the keys.
  const zonesList = [0, 1, 2, 3];

  const activeZoneIndex = zonesList.find(idx => t(`zones.items.${idx}.id`) === activeZoneId) || 0;

  return (
    <section className="bg-zinc-950 py-24 px-4 border-b border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-16 space-y-4">
          <h3 className="text-yellow-500 font-bold tracking-[0.4em] uppercase text-xs">{t('zones.badge')}</h3>
          <h2 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">
            {t('zones.title1')} <span className="gold-gradient-text">{t('zones.title2')}</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-light">
            {t('zones.desc')}
          </p>
        </FadeIn>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left: Zone Selector */}
          <FadeIn delay={0.2} direction="right" className="lg:w-1/3 space-y-4">
            {zonesList.map((idx) => {
              const id = t(`zones.items.${idx}.id`);
              const name = t(`zones.items.${idx}.name`);
              const shortDesc = t(`zones.items.${idx}.shortDesc`);
              const isActive = activeZoneId === id;

              return (
                <button
                  key={id}
                  onClick={() => setActiveZoneId(id)}
                  className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 ${
                    isActive 
                      ? 'bg-zinc-900 border-yellow-600/50 shadow-[0_0_30px_rgba(202,138,4,0.15)]' 
                      : 'bg-black border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className={`font-bold uppercase tracking-widest text-sm ${isActive ? 'text-yellow-500' : 'text-white'}`}>
                      {name}
                    </h3>
                    <MapPin size={18} className={isActive ? 'text-yellow-500' : 'text-gray-600'} />
                  </div>
                  <p className="text-gray-500 text-xs font-light">{shortDesc}</p>
                </button>
              );
            })}
          </FadeIn>

          {/* Right: Zone Details */}
          <FadeIn delay={0.3} direction="left" className="lg:w-2/3">
            <GlowCard className="h-full !p-0 overflow-hidden">
              <div className="flex flex-col md:flex-row h-full">
                <div className="md:w-1/2 relative min-h-[300px] md:min-h-full">
                  <img 
                    src={t(`zones.items.${activeZoneIndex}.image`)} 
                    alt={t(`zones.items.${activeZoneIndex}.name`)} 
                    className="absolute inset-0 w-full h-full object-cover grayscale opacity-60 mix-blend-luminosity"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:hidden" />
                  <div className="absolute bottom-8 left-8">
                    <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-2">
                      {t(`zones.items.${activeZoneIndex}.name`)}
                    </h3>
                    <div className="inline-flex items-center space-x-2 bg-yellow-600/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-yellow-600/30">
                      <Building size={14} className="text-yellow-500" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-yellow-500">
                        {t(`zones.items.${activeZoneIndex}.shortDesc`)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="md:w-1/2 p-8 md:p-12 space-y-8 bg-zinc-900/50 backdrop-blur-sm">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign size={16} className="text-gray-500" />
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">{t('zones.labels.ticket')}</p>
                    </div>
                    <p className="text-xl font-bold text-white">{t(`zones.items.${activeZoneIndex}.ticket`)}</p>
                  </div>
                  
                  <div className="h-px w-full bg-white/5" />

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp size={16} className="text-gray-500" />
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">{t('zones.labels.yield')}</p>
                    </div>
                    <p className="text-2xl font-black text-yellow-500">{t(`zones.items.${activeZoneIndex}.yield`)}</p>
                  </div>

                  <div className="h-px w-full bg-white/5" />

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Users size={16} className="text-gray-500" />
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">{t('zones.labels.profile')}</p>
                    </div>
                    <p className="text-sm font-light text-gray-300 leading-relaxed">{t(`zones.items.${activeZoneIndex}.profile`)}</p>
                  </div>

                  <div className="h-px w-full bg-white/5" />

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin size={16} className="text-gray-500" />
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">{t('zones.labels.plusvalia')}</p>
                    </div>
                    <p className="text-sm font-bold text-white uppercase tracking-wider">{t(`zones.items.${activeZoneIndex}.plusvalia`)}</p>
                  </div>
                </div>
              </div>
            </div>
          </GlowCard>
        </FadeIn>
        </div>
      </div>
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-600/5 blur-[150px] rounded-full pointer-events-none" />
    </section>
  );
};

export default InvestmentZones;

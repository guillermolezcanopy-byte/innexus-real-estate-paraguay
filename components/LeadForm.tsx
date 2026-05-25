
import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { COUNTRIES } from '../countries';
import { useLanguage } from '../context/LanguageContext';
import FadeIn from './ui/FadeIn';
import Button from './ui/Button';

const LeadForm: React.FC = () => {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: 'Argentina',
    interest: 'Quiero invertir'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await fetch('https://formsubmit.co/ajax/melissainnexus@realestatecom.net', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `Nuevo Lead Inmobiliario de Smart Systems AI: ${formData.name}`,
          _template: 'box',
          _replyto: formData.email,
          Mensaje_Interno: 'Tenes una nueva lead por parte de Smart Systems AI. Asegurate de contactarle ya mismo.',
          Nombre: formData.name,
          Email: formData.email,
          Pais_de_Origen: formData.country,
          Interes: formData.interest
        })
      });
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Hubo un error al enviar el formulario. Por favor, intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-zinc-900 py-24 text-center">
        <CheckCircle size={64} className="text-yellow-500 mx-auto mb-6" />
        <h2 className="text-3xl font-bold uppercase">{t('leadForm.successTitle')}</h2>
        <p className="text-gray-400 mt-2">{t('leadForm.successDesc')}</p>
      </div>
    );
  }

  return (
    <section id="contacto" className="bg-zinc-900 py-24 px-4">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-16">
        <FadeIn direction="right" className="flex-1">
          <h2 className="text-4xl font-black uppercase tracking-tighter">{t('leadForm.title1')} <span className="gold-gradient-text">{t('leadForm.title2')}</span></h2>
          <p className="text-gray-400 mt-6 font-light">{t('leadForm.subtitle')}</p>
        </FadeIn>
        <FadeIn direction="left" className="flex-1">
          <form onSubmit={handleSubmit} className="bg-black p-8 rounded-3xl space-y-4 border border-white/5">
          <input 
            required 
            type="text" 
            placeholder={t('leadForm.name')} 
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-zinc-900 border border-white/10 rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-yellow-600 transition-colors" 
          />
          <input 
            required 
            type="email" 
            placeholder="Email" 
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-zinc-900 border border-white/10 rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-yellow-600 transition-colors" 
          />
          <select 
            value={formData.country}
            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
            className="w-full bg-zinc-900 border border-white/10 rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-yellow-600 transition-colors text-gray-300"
          >
            <option value="" disabled>{t('leadForm.country')}</option>
            {COUNTRIES.map((country) => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>
          <select 
            value={formData.interest}
            onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
            className="w-full bg-zinc-900 border border-white/10 rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-yellow-600 transition-colors text-gray-300"
          >
            <option value="Quiero invertir">{t('leadForm.interest.invest')}</option>
            <option value="Comprar para mi vivienda">{t('leadForm.interest.buy')}</option>
            <option value="Alquilar propiedad">{t('leadForm.interest.rent')}</option>
            <option value="Vender propiedad">{t('leadForm.interest.sell')}</option>
            <option value="Referir a un inversor">{t('leadForm.interest.refer')}</option>
            <option value="Asesoría estratégica de inversión">{t('leadForm.interest.advise')}</option>
          </select>
          <Button 
            type="submit" 
            disabled={loading}
            className="w-full"
            icon={!loading && <Send size={16} />}
          >
            {loading ? t('leadForm.sending') : t('leadForm.send')}
          </Button>
        </form>
        </FadeIn>
      </div>
    </section>
  );
};

export default LeadForm;

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Stethoscope, Baby, User, ShieldCheck } from 'lucide-react';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'ta', name: 'Tamil' },
  { code: 'hi', name: 'Hindi' },
  { code: 'te', name: 'Telugu' },
  { code: 'ml', name: 'Malayalam' },
  { code: 'kn', name: 'Kannada' }
];

const LandingPage = () => {
  const navigate = useNavigate();
  const { language, setLanguage, t, setQuestionnaireType } = useAppContext();

  useEffect(() => {
    if (!language) setLanguage('en');
  }, [language, setLanguage]);

  const handleSelect = (type) => {
    setQuestionnaireType(type);
    navigate('/details');
  };

  return (
    <div className="split-screen animate-fade-in">
      
      {/* Absolute Top Nav Overlay */}
      <div style={{ position: 'absolute', top: 0, right: 0, width: '100%', display: 'flex', justifyContent: 'flex-end', padding: '1rem 2rem', zIndex: 10 }}>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', color: 'white', fontWeight: '500', fontSize: '0.9rem' }}>
          <span style={{ cursor: 'pointer', opacity: 0.8 }}>About Us</span>
          <span style={{ cursor: 'pointer', opacity: 0.8 }}>Contact Us</span>
          <select 
            value={language || 'en'} 
            onChange={(e) => setLanguage(e.target.value)}
            style={{ 
              background: 'rgba(255,255,255,0.2)', 
              color: 'white', 
              border: '1px solid rgba(255,255,255,0.4)', 
              padding: '0.25rem 0.5rem', 
              borderRadius: '4px',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            {languages.map(lang => (
              <option key={lang.code} value={lang.code} style={{ color: 'black' }}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* LEFT SIDE (Dark) */}
      <div className="split-left" style={{ justifyContent: 'center', position: 'relative' }}>
        <div style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'center' }}>
          <Stethoscope size={64} color="var(--color-primary-light)" style={{ marginBottom: '1.5rem', margin: '0 auto' }} />
          <h1 style={{ color: 'white', fontSize: '2.5rem', lineHeight: '1.2', marginBottom: '1.5rem' }}>
            {t('portalTitle')}
          </h1>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.3)', width: '50%', margin: '0 auto 1.5rem auto' }}></div>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1rem', lineHeight: '1.6' }}>
            {t('portalDesc')}
          </p>
        </div>
      </div>

      {/* RIGHT SIDE (Teal) */}
      <div className="split-right" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ width: '100%', maxWidth: '900px' }}>
          
          <div className="text-center mb-4">
            <h2 style={{ color: 'white', fontSize: '2.2rem', marginBottom: '0.5rem', fontWeight: '400' }}>{t('assessmentType')}</h2>
            <p style={{ color: 'rgba(255,255,255,0.9)' }}>{t('selectQuestionnaire')}</p>
          </div>

          <div style={{ display: 'flex', gap: '2rem', marginTop: '3rem' }}>
            
            {/* Children Column */}
            <div style={{ flex: 1, borderRight: '1px solid rgba(255,255,255,0.3)', paddingRight: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ backgroundColor: 'rgba(255,255,255,0.15)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
                <Baby size={48} color="white" />
              </div>
              <h3 style={{ color: 'white', fontSize: '1.25rem', marginBottom: '1rem' }}>{t('childrenTitle')}</h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', marginBottom: '2rem', flexGrow: 1 }}>
                {t('childrenDesc')}
              </p>
              <button 
                onClick={() => handleSelect('children')}
                style={{ backgroundColor: 'white', color: 'var(--color-primary-dark)', padding: '0.75rem 1.5rem', border: 'none', borderRadius: '4px', fontWeight: '600', cursor: 'pointer', width: '100%', transition: 'all 0.2s' }}
              >
                {t('startAssessment')} &rarr;
              </button>
            </div>

            {/* Adults Column */}
            <div style={{ flex: 1, borderRight: '1px solid rgba(255,255,255,0.3)', paddingRight: '2rem', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ backgroundColor: 'rgba(255,255,255,0.15)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
                <User size={48} color="white" />
              </div>
              <h3 style={{ color: 'white', fontSize: '1.25rem', marginBottom: '1rem' }}>{t('adultsTitle')}</h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', marginBottom: '2rem', flexGrow: 1 }}>
                {t('adultsDesc')}
              </p>
              <button 
                onClick={() => handleSelect('adult')}
                style={{ backgroundColor: 'white', color: 'var(--color-primary-dark)', padding: '0.75rem 1.5rem', border: 'none', borderRadius: '4px', fontWeight: '600', cursor: 'pointer', width: '100%', transition: 'all 0.2s' }}
              >
                {t('startAssessment')} &rarr;
              </button>
            </div>

            {/* Admin Column */}
            <div style={{ flex: 1, paddingLeft: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ backgroundColor: 'rgba(255,255,255,0.15)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
                <ShieldCheck size={48} color="white" />
              </div>
              <h3 style={{ color: 'white', fontSize: '1.25rem', marginBottom: '1rem' }}>{t('adminPanel')}</h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', marginBottom: '2rem', flexGrow: 1 }}>
                {t('adminDesc')}
              </p>
              <button 
                onClick={() => navigate('/admin-login')}
                style={{ backgroundColor: 'white', color: 'var(--color-primary-dark)', padding: '0.75rem 1.5rem', border: 'none', borderRadius: '4px', fontWeight: '600', cursor: 'pointer', width: '100%', transition: 'all 0.2s' }}
              >
                {t('adminLogin')} &rarr;
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;

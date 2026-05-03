import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Globe } from 'lucide-react';

const languages = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'hi', name: 'Hindi', native: 'हिंदी' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' }
];

const LanguageSelectionPage = () => {
  const navigate = useNavigate();
  const { setLanguage } = useAppContext();

  const handleSelectLanguage = (code) => {
    setLanguage(code);
    navigate('/landing');
  };

  return (
    <div className="container flex flex-col items-center justify-center min-h-screen animate-fade-in">
      <div className="card text-center" style={{ maxWidth: '500px', width: '100%' }}>
        <Globe size={48} className="mb-4 text-primary-dark" style={{ color: 'var(--color-primary-dark)', margin: '0 auto' }} />
        <h1 className="mb-2">Select Language</h1>
        <p className="mb-4 text-text-light">Please choose your preferred language to continue.</p>
        
        <div className="grid grid-cols-1 gap-4 mt-4">
          {languages.map((lang) => (
            <button
              key={lang.code}
              className="btn btn-outline flex justify-between items-center"
              onClick={() => handleSelectLanguage(lang.code)}
            >
              <span style={{ fontWeight: '600' }}>{lang.name}</span>
              <span style={{ color: 'var(--color-text-light)' }}>{lang.native}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LanguageSelectionPage;

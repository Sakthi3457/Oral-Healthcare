import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Baby, User, ShieldCheck } from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();
  const { setQuestionnaireType, t } = useAppContext();

  const handleSelect = (type) => {
    setQuestionnaireType(type);
    navigate('/details');
  };

  return (
    <div className="container flex flex-col items-center justify-center min-h-screen animate-fade-in">
      <div className="text-center mb-4">
        <h1 style={{ color: 'var(--color-primary-dark)' }}>{t('assessmentType')}</h1>
        <p className="text-text-light">{t('selectQuestionnaire')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4" style={{ width: '100%', maxWidth: '1000px' }}>
        
        {/* Children Card */}
        <div className="card card-interactive text-center flex flex-col items-center" onClick={() => handleSelect('children')}>
          <div style={{ backgroundColor: 'var(--color-primary-light)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
            <Baby size={64} style={{ color: 'var(--color-primary-dark)' }} />
          </div>
          <h2 className="mb-2">{t('childrenTitle')}</h2>
          <p className="mb-4 text-text-light" style={{ flexGrow: 1 }}>
            {t('childrenDesc')}
          </p>
          <button className="btn btn-primary w-100" style={{ width: '100%' }}>{t('startAssessment')}</button>
        </div>

        {/* Adult Card */}
        <div className="card card-interactive text-center flex flex-col items-center" onClick={() => handleSelect('adult')}>
          <div style={{ backgroundColor: '#E0F2E9', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
            <User size={64} style={{ color: '#4A9F7F' }} />
          </div>
          <h2 className="mb-2">{t('adultsTitle')}</h2>
          <p className="mb-4 text-text-light" style={{ flexGrow: 1 }}>
            {t('adultsDesc')}
          </p>
          <button className="btn btn-primary w-100" style={{ width: '100%', backgroundColor: '#4A9F7F', color: 'white' }}>{t('startAssessment')}</button>
        </div>

        {/* Admin Card */}
        <div className="card card-interactive text-center flex flex-col items-center" onClick={() => navigate('/admin-login')}>
          <div style={{ backgroundColor: '#F0F4F8', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
            <ShieldCheck size={64} style={{ color: '#718096' }} />
          </div>
          <h2 className="mb-2">{t('adminPanel')}</h2>
          <p className="mb-4 text-text-light" style={{ flexGrow: 1 }}>
            {t('adminDesc')}
          </p>
          <button className="btn btn-outline w-100" style={{ width: '100%' }}>{t('adminLogin')}</button>
        </div>

      </div>
    </div>
  );
};

export default HomePage;

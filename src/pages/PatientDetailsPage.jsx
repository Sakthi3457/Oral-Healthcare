import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const PatientDetailsPage = () => {
  const navigate = useNavigate();
  const { setPatientDetails, questionnaireType, t } = useAppContext();
  const [formData, setFormData] = useState({
    caretakerName: '',
    relationship: '',
    patientName: '',
    patientAge: '',
    patientGender: '',
    disabilityType: '',
    contactNumber: '',
    location: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setPatientDetails(formData);
    navigate('/questionnaire');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-background)' }}>
      {/* Top Header matching Landing Page */}
      <div style={{ backgroundColor: 'var(--color-secondary)', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ color: 'white', fontSize: '1.25rem', margin: 0 }}>
          {t('portalTitle')}
        </h2>
        <button 
          onClick={() => navigate('/')} 
          style={{ background: 'none', border: '1px solid rgba(255,255,255,0.4)', color: 'white', padding: '0.25rem 1rem', borderRadius: '4px', cursor: 'pointer' }}
        >
          {t('backToHome') || 'Home'}
        </button>
      </div>

      <div className="container flex flex-col items-center justify-center animate-fade-in py-5" style={{ padding: '2rem 1rem' }}>
        <div className="card" style={{ width: '100%', maxWidth: '600px', borderTop: '5px solid var(--color-primary)' }}>
          <h2 className="mb-1 text-center" style={{ color: 'var(--color-primary-dark)', fontSize: '1.5rem' }}>
            {questionnaireType === 'children' ? t('childrenTitle') : t('adultsTitle')} - {t('detailsTitle')}
          </h2>
          <p className="mb-4 text-center text-text-light" style={{ fontSize: '0.9rem' }}>
            {t('detailsDesc')}
          </p>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Caretaker Details */}
              <div className="form-group mb-3">
                <label className="form-label">{t('caretakerName')}</label>
                <input type="text" className="form-control" name="caretakerName" required onChange={handleChange} />
              </div>
              <div className="form-group mb-3">
                <label className="form-label">{t('relationship')}</label>
                <select className="form-control" name="relationship" required onChange={handleChange}>
                  <option value="">{t('selectRel')}</option>
                  <option value="parent">{t('relParent')}</option>
                  <option value="guardian">{t('relGuardian')}</option>
                  <option value="nurse">{t('relNurse')}</option>
                  <option value="relative">{t('relOther')}</option>
                </select>
              </div>

              {/* Patient Details */}
              <div className="form-group mb-3">
                <label className="form-label">{t('patientName')}</label>
                <input type="text" className="form-control" name="patientName" required onChange={handleChange} />
              </div>
              <div className="form-group mb-3">
                <label className="form-label">{t('patientAge')}</label>
                <input type="number" className="form-control" name="patientAge" min="1" max="120" required onChange={handleChange} />
              </div>
              <div className="form-group mb-3">
                <label className="form-label">{t('patientGender')}</label>
                <select className="form-control" name="patientGender" required onChange={handleChange}>
                  <option value="">{t('selectGender')}</option>
                  <option value="male">{t('male')}</option>
                  <option value="female">{t('female')}</option>
                  <option value="other">{t('other')}</option>
                </select>
              </div>
              <div className="form-group mb-3">
                <label className="form-label">{t('disabilityType')}</label>
                <select className="form-control" name="disabilityType" required onChange={handleChange}>
                  <option value="">{t('selectDisability')}</option>
                  <option value="physical">{t('disPhysical')}</option>
                  <option value="intellectual">{t('disIntellectual')}</option>
                  <option value="sensory">{t('disSensory')}</option>
                  <option value="multiple">{t('disMultiple')}</option>
                  <option value="other">{t('other')}</option>
                </select>
              </div>

              {/* Optional Contact */}
              <div className="form-group mb-3">
                <label className="form-label">{t('contactOpt')}</label>
                <input type="tel" className="form-control" name="contactNumber" onChange={handleChange} />
              </div>
              <div className="form-group mb-3">
                <label className="form-label">{t('locationOpt')}</label>
                <input type="text" className="form-control" name="location" onChange={handleChange} />
              </div>
            </div>

            <div className="mt-4 flex justify-between">
              <button type="button" className="btn btn-outline" style={{ padding: '0.5rem 1.5rem' }} onClick={() => navigate('/')}>
                {t('back')}
              </button>
              <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem' }}>
                {t('continueToQuestions')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PatientDetailsPage;

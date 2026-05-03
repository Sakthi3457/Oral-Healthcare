import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { calculateRisk } from '../data/questions';
import { AlertTriangle, CheckCircle, Info, Calendar } from 'lucide-react';

const ResultsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { answers, patientDetails, questionnaireType, updateAppointment, resetFlow, t } = useAppContext();
  const [riskLevel, setRiskLevel] = useState(location.state?.riskLevel || null);
  const submissionId = location.state?.submissionId;
  const [appointmentDate, setAppointmentDate] = useState('');
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    if (!answers || Object.keys(answers).length === 0) {
      navigate('/details');
      return;
    }

    if (!riskLevel) {
      const calculatedRisk = calculateRisk(answers, questionnaireType);
      setRiskLevel(calculatedRisk);
    }
  }, [answers, navigate, questionnaireType, riskLevel]);

  if (!riskLevel) return null;

  const getRiskColor = () => {
    if (riskLevel === 'High') return 'var(--color-error)';
    if (riskLevel === 'Medium') return 'var(--color-warning)';
    return 'var(--color-success)';
  };

  const getRiskIcon = () => {
    if (riskLevel === 'High') return <AlertTriangle size={48} color="white" />;
    if (riskLevel === 'Medium') return <Info size={48} color="white" />;
    return <CheckCircle size={48} color="white" />;
  };

  const handleBookAppointment = () => {
    if (appointmentDate && submissionId) {
      updateAppointment(submissionId, appointmentDate);
      setBooked(true);
    }
  };

  const handleFinish = () => {
    resetFlow();
    navigate('/');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-background)' }}>
      {/* Top Header */}
      <div style={{ backgroundColor: 'var(--color-secondary)', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ color: 'white', fontSize: '1.25rem', margin: 0 }}>
          {t('portalTitle')}
        </h2>
        <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
          Assessment Complete
        </span>
      </div>

      <div className="container flex flex-col items-center justify-center animate-fade-in py-5" style={{ padding: '2rem 1rem' }}>
        <div className="card text-center" style={{ width: '100%', maxWidth: '700px', borderTop: `5px solid ${getRiskColor()}` }}>
          
          <h1 className="mb-2" style={{ fontSize: '1.75rem' }}>{t('resultsTitle')}</h1>
          <p className="text-text-light mb-4" style={{ fontSize: '0.95rem' }}>
            Thank you for completing the oral health assessment for {patientDetails.patientName}.
          </p>

          {/* Risk Banner */}
          <div style={{
            backgroundColor: getRiskColor(),
            padding: '1.5rem',
            borderRadius: 'var(--border-radius)',
            color: 'white',
            marginBottom: '2rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
          }}>
            {getRiskIcon()}
            <h2 className="mt-2" style={{ color: 'white', marginBottom: '0.25rem', fontSize: '1.5rem' }}>{riskLevel} Risk</h2>
            <p style={{ opacity: 0.9, maxWidth: '600px', fontSize: '0.9rem' }}>
              Based on the responses provided, the patient's oral health risk is currently assessed as {riskLevel}.
            </p>
          </div>

          {/* Recommendations */}
          <div className="text-left mb-4">
            <h3 style={{ color: 'var(--color-primary-dark)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Guidance & Recommendations</h3>
            <div className="card" style={{ backgroundColor: '#F8FAFC', boxShadow: 'none', border: '1px solid #E2E8F0', padding: '1.25rem' }}>
              <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.7', fontSize: '0.9rem', color: 'var(--color-text)' }}>
                {riskLevel === 'High' && (
                  <>
                    <li><strong>Urgent Dental Visit:</strong> Please schedule an appointment with a dentist as soon as possible.</li>
                    <li><strong>Assisted Cleaning:</strong> The caretaker should directly assist or perform daily teeth cleaning (twice a day).</li>
                    <li><strong>Dietary Changes:</strong> Immediately reduce the intake of sweet foods, soft drinks, and candies.</li>
                  </>
                )}
                {riskLevel === 'Medium' && (
                  <>
                    <li><strong>Routine Dental Visit:</strong> Schedule a routine dental check-up within the next 1-2 months.</li>
                    <li><strong>Improve Hygiene:</strong> Brush teeth twice daily with fluoride toothpaste. Ensure supervision.</li>
                    <li><strong>Limit Sugars:</strong> Reduce frequency of sugary snacks and drinks.</li>
                  </>
                )}
                {riskLevel === 'Low' && (
                  <>
                    <li><strong>Maintain Great Habits:</strong> Continue brushing twice a day with fluoride toothpaste.</li>
                    <li><strong>Regular Check-ups:</strong> Visit the dentist every 6 months for routine cleaning.</li>
                    <li><strong>Healthy Diet:</strong> Keep up the balanced diet with limited sugary foods.</li>
                  </>
                )}
              </ul>
            </div>
          </div>

          {/* Appointment Booking */}
          <div className="mb-5 text-left p-4" style={{ backgroundColor: 'var(--color-primary-light)', borderRadius: '8px', border: '1px solid var(--color-primary)' }}>
            <h3 style={{ color: 'var(--color-secondary)', fontSize: '1.1rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={18} /> Schedule Appointment
            </h3>
            {booked ? (
              <div style={{ color: 'var(--color-secondary)', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={18} color="var(--color-success)" />
                Appointment requested for {new Date(appointmentDate).toLocaleDateString()}. The admin has been notified.
              </div>
            ) : (
              <div>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-secondary)', marginBottom: '1rem', opacity: 0.9 }}>
                  Would you like to schedule an in-clinic follow-up based on these results?
                </p>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <input 
                    type="date" 
                    className="form-control" 
                    style={{ flexGrow: 1, borderColor: 'var(--color-primary-dark)' }} 
                    value={appointmentDate}
                    onChange={(e) => setAppointmentDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                  <button 
                    className="btn btn-primary" 
                    style={{ backgroundColor: 'var(--color-secondary)', whiteSpace: 'nowrap' }}
                    onClick={handleBookAppointment}
                    disabled={!appointmentDate}
                  >
                    Request Date
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Disclaimer */}
          <p className="mb-4 text-text-light" style={{ fontSize: '0.8rem', fontStyle: 'italic' }}>
            Disclaimer: This assessment does not replace a professional dental consultation.
          </p>

          <button className="btn btn-primary" onClick={handleFinish} style={{ width: '100%', maxWidth: '300px', padding: '0.75rem' }}>
            {t('returnHome')}
          </button>

        </div>
      </div>
    </div>
  );
};

export default ResultsPage;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { adultQuestions, childrenQuestions } from '../data/questions';

const QuestionnairePage = () => {
  const navigate = useNavigate();
  const { questionnaireType, answers, setAnswers, patientDetails, saveSubmission, t } = useAppContext();
  const [currentStep, setCurrentStep] = useState(0);

  const questions = questionnaireType === 'children' ? childrenQuestions : adultQuestions;

  useEffect(() => {
    if (!questionnaireType || !patientDetails.caretakerName) {
      navigate('/details');
    }
  }, [questionnaireType, patientDetails, navigate]);

  if (!questions) return null;

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  const handleOptionSelect = (option) => {
    if (currentQuestion.type === 'single') {
      setAnswers({ ...answers, [currentQuestion.id]: option });
    } else if (currentQuestion.type === 'multiple') {
      const currentSelections = answers[currentQuestion.id] || [];
      if (currentSelections.includes(option)) {
        setAnswers({
          ...answers,
          [currentQuestion.id]: currentSelections.filter(o => o !== option)
        });
      } else {
        setAnswers({
          ...answers,
          [currentQuestion.id]: [...currentSelections, option]
        });
      }
    }
  };

  const isOptionSelected = (option) => {
    if (currentQuestion.type === 'single') {
      return answers[currentQuestion.id] === option;
    }
    const currentSelections = answers[currentQuestion.id] || [];
    return currentSelections.includes(option);
  };

  const isNextDisabled = () => {
    const currentAnswer = answers[currentQuestion.id];
    if (currentQuestion.type === 'single') {
      return !currentAnswer;
    }
    return !currentAnswer || currentAnswer.length === 0;
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      import('../data/questions').then(({ calculateRisk }) => {
        const calculatedRisk = calculateRisk(answers, questionnaireType);
        const submissionId = saveSubmission(calculatedRisk);
        navigate('/results', { state: { riskLevel: calculatedRisk, submissionId } });
      });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate('/details');
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-background)' }}>
      {/* Top Header */}
      <div style={{ backgroundColor: 'var(--color-secondary)', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ color: 'white', fontSize: '1.25rem', margin: 0 }}>
          {t('portalTitle')}
        </h2>
        <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
          Patient: {patientDetails.patientName}
        </span>
      </div>

      <div className="container flex flex-col items-center justify-center animate-fade-in py-5" style={{ padding: '2rem 1rem' }}>
        <div className="card" style={{ width: '100%', maxWidth: '650px', borderTop: '5px solid var(--color-primary)' }}>
          
          {/* Progress */}
          <div className="mb-4">
            <div className="flex justify-between text-text-light mb-1" style={{ fontSize: '0.85rem' }}>
              <span>{t('questionStr')} {currentStep + 1} {t('ofStr')} {questions.length}</span>
              <span>{Math.round(progress)}% {t('completedStr')}</span>
            </div>
            <div className="progress-container" style={{ height: '6px' }}>
              <div className="progress-bar" style={{ width: `${progress}%`, backgroundColor: 'var(--color-primary)' }}></div>
            </div>
          </div>

          {/* Question */}
          <h2 className="mb-4" style={{ fontSize: '1.35rem', lineHeight: '1.4' }}>{currentQuestion.text}</h2>

          {/* Options */}
          <div className="mb-4">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                className={`option-btn ${isOptionSelected(option) ? 'selected' : ''}`}
                onClick={() => handleOptionSelect(option)}
                style={{ 
                  padding: '1rem', 
                  fontSize: '1rem', 
                  marginBottom: '0.75rem', 
                  borderColor: isOptionSelected(option) ? 'var(--color-primary)' : '#E2E8F0',
                  backgroundColor: isOptionSelected(option) ? 'var(--color-primary-light)' : 'transparent',
                  color: isOptionSelected(option) ? 'var(--color-secondary)' : 'var(--color-text)'
                }}
              >
                <div style={{
                  width: '18px', 
                  height: '18px', 
                  borderRadius: currentQuestion.type === 'single' ? '50%' : '4px',
                  border: '2px solid',
                  borderColor: isOptionSelected(option) ? 'var(--color-primary-dark)' : '#CBD5E0',
                  marginRight: '1rem',
                  backgroundColor: isOptionSelected(option) ? 'var(--color-primary-dark)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {isOptionSelected(option) && <div style={{ width: '8px', height: '8px', backgroundColor: 'white', borderRadius: currentQuestion.type === 'single' ? '50%' : '2px' }}></div>}
                </div>
                {option}
              </button>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-between mt-4">
            <button className="btn btn-outline" style={{ padding: '0.5rem 1.5rem' }} onClick={handleBack}>
              {t('back')}
            </button>
            <button className="btn btn-primary" style={{ padding: '0.5rem 1.5rem' }} onClick={handleNext} disabled={isNextDisabled()}>
              {currentStep === questions.length - 1 ? t('submitStr') : t('nextStr')}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default QuestionnairePage;

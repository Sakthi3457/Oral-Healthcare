import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { translations } from '../data/translations';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [language, setLanguage] = useState(localStorage.getItem('appLang') || null);
  const [patientDetails, setPatientDetails] = useState({});
  const [questionnaireType, setQuestionnaireType] = useState(null); // 'children' or 'adult'
  const [answers, setAnswers] = useState({});

  // Persist language
  useEffect(() => {
    if (language) {
      localStorage.setItem('appLang', language);
    }
  }, [language]);

  const t = useCallback((key) => {
    const lang = language || 'en';
    const dict = translations[lang] || translations['en'];
    return dict[key] || translations['en'][key] || key;
  }, [language]);

  const saveSubmission = (riskLevel) => {
    const submissionId = Date.now().toString();
    const submission = {
      id: submissionId,
      date: new Date().toISOString(),
      patientDetails,
      type: questionnaireType,
      answers,
      riskLevel,
      appointment: null
    };

    const existing = JSON.parse(localStorage.getItem('submissions') || '[]');
    localStorage.setItem('submissions', JSON.stringify([submission, ...existing]));
    return submissionId;
  };

  const updateAppointment = (id, appointmentDate) => {
    const existing = JSON.parse(localStorage.getItem('submissions') || '[]');
    const updated = existing.map(sub =>
      sub.id === id ? { ...sub, appointment: appointmentDate } : sub
    );
    localStorage.setItem('submissions', JSON.stringify(updated));
  };

  const resetFlow = () => {
    setPatientDetails({});
    setQuestionnaireType(null);
    setAnswers({});
  };

  return (
    <AppContext.Provider value={{
      language,
      setLanguage,
      patientDetails,
      setPatientDetails,
      questionnaireType,
      setQuestionnaireType,
      answers,
      setAnswers,
      saveSubmission,
      updateAppointment,
      resetFlow,
      t
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);

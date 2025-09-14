
import React, { useState, useCallback } from 'react';
import { ReportData } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import StepProgressBar from './components/StepProgressBar';
import PhotoStep from './components/PhotoStep';
import LocationStep from './components/LocationStep';
import AssessmentStep from './components/AssessmentStep';
import StatusStep from './components/StatusStep';
import SummaryStep from './components/SummaryStep';
import HistoryView from './components/HistoryView';
import { submitReport } from './services/mockApi';
import { STEPS } from './constants';

const getInitialReportData = (): ReportData => ({
  id: `report-${Date.now()}`,
  timestamp: new Date().toLocaleString('pl-PL'),
  objectId: '',
  objectType: 'Most',
  inspector: '',
  photos: [],
  geolocation: { lat: null, lng: null, accuracy: null, error: null },
  abutments: { state: '', notes: '' },
  supports: { state: '', notes: '' },
  surface: { state: '', notes: '' },
  approaches: { state: '', notes: '' },
  barriers: { state: '', notes: '' },
  bearings: { state: '' },
  drainage: { state: '' },
  status: '',
  conditionalUse: { tonnageLimit: '', speedLimit: '', oneWay: false, passengerCarsOnly: false, other: '' },
});

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [reportData, setReportData] = useLocalStorage<ReportData>('draftReport', getInitialReportData());
  const [history, setHistory] = useLocalStorage<ReportData[]>('reportHistory', []);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'success' | 'error' | null>(null);
  const [view, setView] = useState<'form' | 'history'>('form');

  const updateReportData = useCallback(<T,>(field: keyof ReportData, value: T) => {
    setReportData(prev => ({ ...prev, [field]: value }));
  }, [setReportData]);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmissionStatus(null);
    try {
      await submitReport(reportData);
      setHistory([reportData, ...history.slice(0, 19)]);
      setReportData(getInitialReportData());
      setCurrentStep(0);
      setSubmissionStatus('success');
    } catch (error) {
      console.error("Submission failed", error);
      setSubmissionStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmissionStatus(null), 5000);
    }
  };
  
  const startNewReport = () => {
      if (window.confirm("Czy na pewno chcesz rozpocząć nowy raport? Niezapisane zmiany w szkicu zostaną utracone.")) {
          setReportData(getInitialReportData());
          setCurrentStep(0);
          setView('form');
      }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <PhotoStep data={reportData} onUpdate={updateReportData} />;
      case 1:
        return <LocationStep data={reportData} onUpdate={updateReportData} />;
      case 2:
        return <AssessmentStep data={reportData} onUpdate={updateReportData} />;
      case 3:
        return <StatusStep data={reportData} onUpdate={updateReportData} />;
      case 4:
        return <SummaryStep data={reportData} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-200 font-sans">
      <header className="bg-slate-800 text-white p-4 shadow-md flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold">Raport Terenowy</h1>
        <div>
           <button onClick={startNewReport} className="text-sm bg-blue-600 hover:bg-blue-700 rounded-md px-3 py-2 mr-2">
            <i className="fa-solid fa-plus mr-1"></i> Nowy Raport
          </button>
          <button onClick={() => setView(view === 'form' ? 'history' : 'form')} className="text-sm bg-slate-600 hover:bg-slate-700 rounded-md px-3 py-2">
            {view === 'form' ? <><i className="fa-solid fa-clock-rotate-left mr-1"></i> Historia</> : <><i className="fa-solid fa-file-lines mr-1"></i> Formularz</>}
          </button>
        </div>
      </header>

      <main className="p-4 max-w-4xl mx-auto">
        {view === 'form' ? (
          <div className="bg-white p-4 sm:p-6 rounded-lg shadow-lg">
            <StepProgressBar currentStep={currentStep} steps={STEPS} />
            <div className="mt-6">
              {renderStep()}
            </div>
            <div className="mt-8 pt-4 border-t border-slate-200 flex justify-between items-center">
              <button onClick={handleBack} disabled={currentStep === 0 || isSubmitting} className="px-6 py-3 bg-slate-500 text-white font-bold rounded-lg shadow-md hover:bg-slate-600 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors text-lg min-w-[120px]">
                Wstecz
              </button>
              {currentStep === STEPS.length - 1 ? (
                <button onClick={handleSubmit} disabled={isSubmitting} className="px-6 py-3 bg-green-600 text-white font-bold rounded-lg shadow-md hover:bg-green-700 disabled:bg-green-300 disabled:cursor-not-allowed transition-colors text-lg min-w-[120px]">
                  {isSubmitting ? <i className="fas fa-spinner fa-spin"></i> : "Wyślij Raport"}
                </button>
              ) : (
                <button onClick={handleNext} className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 transition-colors text-lg min-w-[120px]">
                  Dalej
                </button>
              )}
            </div>
            {submissionStatus && (
              <div className={`mt-4 p-4 rounded-md text-center text-white ${submissionStatus === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
                {submissionStatus === 'success' ? 'Raport pomyślnie wysłany!' : 'Błąd podczas wysyłania raportu.'}
              </div>
            )}
          </div>
        ) : (
          <HistoryView history={history} setHistory={setHistory} />
        )}
      </main>
    </div>
  );
};

export default App;

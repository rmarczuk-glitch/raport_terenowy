
import React from 'react';
import { ReportData } from '../types';

interface HistoryViewProps {
  history: ReportData[];
  setHistory: React.Dispatch<React.SetStateAction<ReportData[]>>;
}

const HistoryView: React.FC<HistoryViewProps> = ({ history, setHistory }) => {

  const clearHistory = () => {
    if (window.confirm("Czy na pewno chcesz wyczyścić całą historię raportów? Tej operacji nie można cofnąć.")) {
        setHistory([]);
    }
  }
  
  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-slate-700">Historia Raportów (max. 20)</h2>
        {history.length > 0 && 
            <button onClick={clearHistory} className="px-4 py-2 text-sm bg-red-600 text-white font-bold rounded-lg shadow-md hover:bg-red-700">
                <i className="fa-solid fa-trash-can mr-2"></i>Wyczyść Historię
            </button>
        }
      </div>
      
      {history.length === 0 ? (
        <p className="text-slate-500 text-center py-10">Brak zapisanych raportów.</p>
      ) : (
        <ul className="divide-y divide-slate-200">
          {history.map(report => (
            <li key={report.id} className="p-4 hover:bg-slate-50">
              <div className="flex justify-between items-start">
                  <div>
                      <p className="font-semibold text-blue-600">ID Obiektu: {report.objectId || 'Brak ID'}</p>
                      <p className="text-sm text-slate-600">{report.objectType} - {report.inspector}</p>
                  </div>
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      report.status.includes('ZIELONY') ? 'bg-green-100 text-green-800' :
                      report.status.includes('ŻÓŁTY') ? 'bg-yellow-100 text-yellow-800' :
                      report.status.includes('POMARAŃCZOWY') ? 'bg-orange-100 text-orange-800' :
                      report.status.includes('CZERWONY') ? 'bg-red-100 text-red-800' :
                      report.status.includes('CZARNY') ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-800'
                  }`}>
                      {report.status.split(' - ')[0]}
                  </span>
              </div>
              <p className="text-xs text-slate-400 mt-2">{report.timestamp}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default HistoryView;

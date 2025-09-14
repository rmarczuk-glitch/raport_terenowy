
import React from 'react';
import { ReportData } from '../types';
import { STATUS_OPTIONS } from '../constants';

interface StatusStepProps {
  data: ReportData;
  onUpdate: <T,>(field: keyof ReportData, value: T) => void;
}

const StatusStep: React.FC<StatusStepProps> = ({ data, onUpdate }) => {
  
  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onUpdate('status', e.target.value);
  };

  const handleConditionalUseChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const isCheckbox = type === 'checkbox';
    const checked = (e.target as HTMLInputElement).checked;

    onUpdate('conditionalUse', {
      ...data.conditionalUse,
      [name]: isCheckbox ? checked : value,
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-700">4. Kategoryzacja Końcowa</h2>
      <div>
        <label htmlFor="status" className="block text-lg font-medium text-slate-600 mb-2">Status Obiektu</label>
        <select id="status" value={data.status} onChange={handleStatusChange} className="block w-full px-3 py-3 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-lg">
          <option value="" disabled>Wybierz status...</option>
          {Object.entries(STATUS_OPTIONS).map(([key, value]) => (
            <option key={key} value={value}>{value}</option>
          ))}
        </select>
      </div>

      {data.status === STATUS_OPTIONS.YELLOW && (
        <div className="p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg space-y-4">
          <h3 className="text-xl font-semibold text-yellow-800">Warunki użytkowania</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="tonnageLimit" className="block text-sm font-medium text-slate-700">Ograniczenie tonażu do (ton)</label>
              <input type="number" name="tonnageLimit" id="tonnageLimit" value={data.conditionalUse.tonnageLimit} onChange={handleConditionalUseChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm" />
            </div>
            <div>
              <label htmlFor="speedLimit" className="block text-sm font-medium text-slate-700">Ograniczenie prędkości do (km/h)</label>
              <input type="number" name="speedLimit" id="speedLimit" value={data.conditionalUse.speedLimit} onChange={handleConditionalUseChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center">
              <input type="checkbox" name="oneWay" id="oneWay" checked={data.conditionalUse.oneWay} onChange={handleConditionalUseChange} className="h-4 w-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500" />
              <label htmlFor="oneWay" className="ml-2 block text-sm text-slate-900">Ruch jednokierunkowy</label>
            </div>
            <div className="flex items-center">
              <input type="checkbox" name="passengerCarsOnly" id="passengerCarsOnly" checked={data.conditionalUse.passengerCarsOnly} onChange={handleConditionalUseChange} className="h-4 w-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500" />
              <label htmlFor="passengerCarsOnly" className="ml-2 block text-sm text-slate-900">Tylko pojazdy osobowe</label>
            </div>
          </div>
          <div>
            <label htmlFor="other" className="block text-sm font-medium text-slate-700">Inne</label>
            <textarea name="other" id="other" value={data.conditionalUse.other} onChange={handleConditionalUseChange} rows={3} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm"></textarea>
          </div>
        </div>
      )}
    </div>
  );
};

export default StatusStep;

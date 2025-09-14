
import React from 'react';
import { ReportData } from '../types';
import { OBJECT_TYPES, ABUTMENT_STATES, SUPPORT_STATES, SURFACE_STATES, APPROACH_STATES, BARRIER_STATES, BEARING_STATES, DRAINAGE_STATES } from '../constants';

interface AssessmentStepProps {
  data: ReportData;
  onUpdate: <T,>(field: keyof ReportData, value: T) => void;
}

const AssessmentSection: React.FC<{
    title: string;
    stateValue: string;
    notesValue: string;
    onStateChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    onNotesChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    options: string[];
    showNotes: boolean;
}> = ({ title, stateValue, notesValue, onStateChange, onNotesChange, options, showNotes }) => (
    <div className="p-4 border border-slate-200 rounded-lg">
        <h4 className="text-lg font-semibold text-slate-800 mb-2">{title}</h4>
        <div className="space-y-3">
            <select value={stateValue} onChange={onStateChange} className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                <option value="" disabled>Wybierz stan...</option>
                {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
            {showNotes && (
                <textarea value={notesValue} onChange={onNotesChange} placeholder="Uwagi dodatkowe (opcjonalne)" rows={2} className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"></textarea>
            )}
        </div>
    </div>
);

const AssessmentStep: React.FC<AssessmentStepProps> = ({ data, onUpdate }) => {
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onUpdate(name as keyof ReportData, value);
  };
  
  const handleNestedChange = (
    category: 'abutments' | 'supports' | 'surface' | 'approaches' | 'barriers',
    field: 'state' | 'notes',
    value: string
  ) => {
    onUpdate(category, { ...data[category], [field]: value });
  };
  
  const handleSimpleChange = (
    category: 'bearings' | 'drainage',
    value: string
  ) => {
      onUpdate(category, { state: value });
  }

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-slate-700">3. Formularz Oceny Stanu</h2>

      {/* --- INFORMACJE PODSTAWOWE --- */}
      <div className="space-y-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
        <h3 className="text-xl font-semibold text-slate-800">Informacje Podstawowe</h3>
        <div>
          <label htmlFor="objectId" className="block text-sm font-medium text-slate-700">ID obiektu</label>
          <input type="text" name="objectId" id="objectId" value={data.objectId} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
        </div>
        <div>
          <label htmlFor="objectType" className="block text-sm font-medium text-slate-700">Typ obiektu</label>
          <select name="objectType" id="objectType" value={data.objectType} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
            {OBJECT_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="inspector" className="block text-sm font-medium text-slate-700">Inspektor</label>
          <input type="text" name="inspector" id="inspector" value={data.inspector} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
        </div>
         <div>
          <label className="block text-sm font-medium text-slate-700">Data/godzina inspekcji</label>
          <p className="mt-1 text-sm text-slate-500 bg-slate-100 p-2 rounded-md">{data.timestamp}</p>
        </div>
      </div>

      {/* --- OCENA ELEMENTÓW KONSTRUKCYJNYCH --- */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-slate-800">Ocena Elementów Konstrukcyjnych</h3>
        
        <AssessmentSection title="Przyczółki" stateValue={data.abutments.state} notesValue={data.abutments.notes} onStateChange={(e) => handleNestedChange('abutments', 'state', e.target.value)} onNotesChange={(e) => handleNestedChange('abutments', 'notes', e.target.value)} options={ABUTMENT_STATES} showNotes={true} />
        
        <AssessmentSection title="Podpory" stateValue={data.supports.state} notesValue={data.supports.notes} onStateChange={(e) => handleNestedChange('supports', 'state', e.target.value)} onNotesChange={(e) => handleNestedChange('supports', 'notes', e.target.value)} options={SUPPORT_STATES} showNotes={true} />

        <AssessmentSection title="Nawierzchnia" stateValue={data.surface.state} notesValue={data.surface.notes} onStateChange={(e) => handleNestedChange('surface', 'state', e.target.value)} onNotesChange={(e) => handleNestedChange('surface', 'notes', e.target.value)} options={SURFACE_STATES} showNotes={true} />

        <AssessmentSection title="Dojazdy" stateValue={data.approaches.state} notesValue={data.approaches.notes} onStateChange={(e) => handleNestedChange('approaches', 'state', e.target.value)} onNotesChange={(e) => handleNestedChange('approaches', 'notes', e.target.value)} options={APPROACH_STATES} showNotes={true} />

        <AssessmentSection title="Bariery/Poręcze" stateValue={data.barriers.state} notesValue={data.barriers.notes} onStateChange={(e) => handleNestedChange('barriers', 'state', e.target.value)} onNotesChange={(e) => handleNestedChange('barriers', 'notes', e.target.value)} options={BARRIER_STATES} showNotes={true} />
        
        <AssessmentSection title="Łożyska" stateValue={data.bearings.state} notesValue="" onStateChange={(e) => handleSimpleChange('bearings', e.target.value)} onNotesChange={() => {}} options={BEARING_STATES} showNotes={false} />

        <AssessmentSection title="Odwodnienie" stateValue={data.drainage.state} notesValue="" onStateChange={(e) => handleSimpleChange('drainage', e.target.value)} onNotesChange={() => {}} options={DRAINAGE_STATES} showNotes={false} />
        
      </div>
    </div>
  );
};

export default AssessmentStep;

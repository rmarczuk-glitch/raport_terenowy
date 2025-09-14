
import React from 'react';
import { ReportData } from '../types';
import { STATUS_OPTIONS } from '../constants';

interface SummaryStepProps {
  data: ReportData;
}

const SummaryItem: React.FC<{ label: string; value?: string | number | null; children?: React.ReactNode }> = ({ label, value, children }) => (
    <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
        <dt className="text-sm font-medium text-slate-500">{label}</dt>
        <dd className="mt-1 text-sm text-slate-900 sm:mt-0 sm:col-span-2">
            {children || (value ? value : <span className="text-slate-400">Brak danych</span>)}
        </dd>
    </div>
);

const SummaryStep: React.FC<SummaryStepProps> = ({ data }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-700">5. Podsumowanie Raportu</h2>
      <div className="border-t border-slate-200">
        <dl className="divide-y divide-slate-200">
          <SummaryItem label="ID Obiektu" value={data.objectId} />
          <SummaryItem label="Typ Obiektu" value={data.objectType} />
          <SummaryItem label="Inspektor" value={data.inspector} />
          <SummaryItem label="Data/Godzina" value={data.timestamp} />
          
          <SummaryItem label="Lokalizacja">
              {data.geolocation.lat && data.geolocation.lng ? 
                <a href={`https://maps.google.com/?q=${data.geolocation.lat},${data.geolocation.lng}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  {`${data.geolocation.lat.toFixed(5)}, ${data.geolocation.lng.toFixed(5)} (dokł. ${data.geolocation.accuracy?.toFixed(1)}m)`}
                </a>
                : <span className="text-slate-400">Brak danych</span>
              }
          </SummaryItem>
          
          <SummaryItem label="Zdjęcia">
            <div className="flex flex-wrap gap-2">
              {data.photos.length > 0 ? data.photos.map(p => <img key={p.id} src={p.dataUrl} className="h-16 w-16 rounded-md object-cover" alt="miniatura" />) : <span className="text-slate-400">Brak zdjęć</span>}
            </div>
          </SummaryItem>

          <SummaryItem label="Status Obiektu" value={data.status} />
          {data.status === STATUS_OPTIONS.YELLOW && (
            <SummaryItem label="Warunki użytkowania">
                <ul className="list-disc list-inside space-y-1">
                    {data.conditionalUse.tonnageLimit && <li>Tonaż do: {data.conditionalUse.tonnageLimit} ton</li>}
                    {data.conditionalUse.speedLimit && <li>Prędkość do: {data.conditionalUse.speedLimit} km/h</li>}
                    {data.conditionalUse.oneWay && <li>Ruch jednokierunkowy</li>}
                    {data.conditionalUse.passengerCarsOnly && <li>Tylko pojazdy osobowe</li>}
                    {data.conditionalUse.other && <li>Inne: {data.conditionalUse.other}</li>}
                </ul>
            </SummaryItem>
          )}

          <SummaryItem label="Przyczółki" value={`${data.abutments.state} - ${data.abutments.notes || 'brak uwag'}`} />
          <SummaryItem label="Podpory" value={`${data.supports.state} - ${data.supports.notes || 'brak uwag'}`} />
          <SummaryItem label="Nawierzchnia" value={`${data.surface.state} - ${data.surface.notes || 'brak uwag'}`} />
          <SummaryItem label="Dojazdy" value={`${data.approaches.state} - ${data.approaches.notes || 'brak uwag'}`} />
          <SummaryItem label="Bariery/Poręcze" value={`${data.barriers.state} - ${data.barriers.notes || 'brak uwag'}`} />
          <SummaryItem label="Łożyska" value={data.bearings.state} />
          <SummaryItem label="Odwodnienie" value={data.drainage.state} />
        </dl>
      </div>
      <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-400">
        <div className="flex">
          <div className="flex-shrink-0">
            <i className="fa-solid fa-circle-info text-blue-500"></i>
          </div>
          <div className="ml-3">
            <p className="text-sm text-blue-700">
              Sprawdź wszystkie dane przed wysłaniem. Po wysłaniu raportu formularz zostanie zresetowany.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryStep;

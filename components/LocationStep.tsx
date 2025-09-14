
import React, { useEffect, useState } from 'react';
import { ReportData, GeolocationState } from '../types';

interface LocationStepProps {
  data: ReportData;
  onUpdate: <T,>(field: keyof ReportData, value: T) => void;
}

const LocationStep: React.FC<LocationStepProps> = ({ data, onUpdate }) => {
  const [isFetching, setIsFetching] = useState(false);

  const fetchLocation = () => {
    if (!navigator.geolocation) {
      onUpdate('geolocation', { ...data.geolocation, error: "Geolokalizacja nie jest wspierana przez tę przeglądarkę." });
      return;
    }
    
    setIsFetching(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newLocation: GeolocationState = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
          error: null,
        };
        onUpdate('geolocation', newLocation);
        setIsFetching(false);
      },
      (error) => {
        onUpdate('geolocation', { ...data.geolocation, error: error.message });
        setIsFetching(false);
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 }
    );
  };

  useEffect(() => {
    if (data.geolocation.lat === null) {
      fetchLocation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  
  const handleManualChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      onUpdate('geolocation', { ...data.geolocation, [name]: value ? parseFloat(value) : null });
  }

  const { lat, lng, accuracy, error } = data.geolocation;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-700">2. Moduł Geolokalizacji</h2>
      
      <div className="flex items-center justify-between">
          <p className="text-lg font-medium text-slate-600">Automatyczne pobieranie</p>
          <button onClick={fetchLocation} disabled={isFetching} className="px-4 py-2 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 disabled:bg-blue-300 transition-colors">
            {isFetching ? <><i className="fas fa-spinner fa-spin mr-2"></i>Pobieranie...</> : <><i className="fas fa-location-crosshairs mr-2"></i>Pobierz GPS</>}
          </button>
      </div>

      {error && <p className="text-red-500 bg-red-100 p-3 rounded-md">Błąd: {error}</p>}
      
      {lat !== null && lng !== null ? (
        <div className="space-y-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
            <p className="text-lg"><strong>Szerokość (Lat):</strong> {lat.toFixed(6)}</p>
            <p className="text-lg"><strong>Długość (Lng):</strong> {lng.toFixed(6)}</p>
            {accuracy && <p className="text-lg"><strong>Dokładność:</strong> {accuracy.toFixed(1)} metrów</p>}
            <a href={`https://maps.google.com/?q=${lat},${lng}`} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-blue-600 hover:underline">
               <i className="fa-solid fa-map-location-dot mr-2"></i> Otwórz w Google Maps
            </a>
        </div>
      ) : (
          <p className="text-slate-500 text-center py-4">Brak danych geolokalizacyjnych. Naciśnij przycisk, aby pobrać.</p>
      )}

      <div>
        <h3 className="text-lg font-medium text-slate-600 mb-2">Ręczna korekta współrzędnych</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
                <label htmlFor="lat" className="block text-sm font-medium text-slate-700">Szerokość geograficzna (Lat)</label>
                <input type="number" name="lat" id="lat" value={lat || ''} onChange={handleManualChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" step="any" />
            </div>
            <div>
                <label htmlFor="lng" className="block text-sm font-medium text-slate-700">Długość geograficzna (Lng)</label>
                <input type="number" name="lng" id="lng" value={lng || ''} onChange={handleManualChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" step="any" />
            </div>
        </div>
      </div>
    </div>
  );
};

export default LocationStep;

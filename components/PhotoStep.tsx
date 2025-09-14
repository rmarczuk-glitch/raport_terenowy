import React, { useState } from 'react';
import { ReportData, Photo } from '../types';
import { compressImage } from '../utils/imageCompressor';

interface PhotoStepProps {
  data: ReportData;
  onUpdate: <T,>(field: keyof ReportData, value: T) => void;
}

const PhotoStep: React.FC<PhotoStepProps> = ({ data, onUpdate }) => {
  const [isCompressing, setIsCompressing] = useState(false);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    if (data.photos.length + files.length > 10) {
      alert("Można dodać maksymalnie 10 zdjęć.");
      return;
    }
    
    setIsCompressing(true);
    const newPhotos: Photo[] = [...data.photos];
    // FIX: Replaced for...of loop with a standard for loop using files.item(i)
    // to ensure proper type inference for 'file' and resolve 'unknown' type errors.
    for (let i = 0; i < files.length; i++) {
      const file = files.item(i);
      if (!file) continue;

      try {
        const compressedDataUrl = await compressImage(file);
        newPhotos.push({
          id: `${file.name}-${Date.now()}`,
          dataUrl: compressedDataUrl,
          timestamp: new Date().toLocaleString('pl-PL'),
        });
      } catch (error) {
        console.error("Błąd kompresji zdjęcia:", error);
        alert(`Nie udało się przetworzyć pliku: ${file.name}`);
      }
    }
    onUpdate('photos', newPhotos);
    setIsCompressing(false);
  };

  const removePhoto = (id: string) => {
    const updatedPhotos = data.photos.filter(photo => photo.id !== id);
    onUpdate('photos', updatedPhotos);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-700">1. Moduł Fotograficzny</h2>
      <div>
        <label htmlFor="photo-upload" className="block text-lg font-medium text-slate-600 mb-2">Dodaj zdjęcia (max. 10)</label>
        <div className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-md">
          <div className="space-y-1 text-center">
            <i className="fa-solid fa-camera text-4xl text-slate-400"></i>
            <div className="flex text-sm text-slate-600">
              <label htmlFor="photo-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                <span>Wybierz pliki</span>
                <input id="photo-upload" name="photo-upload" type="file" className="sr-only" multiple accept="image/*" capture="environment" onChange={handleFileChange} disabled={data.photos.length >= 10} />
              </label>
              <p className="pl-1">lub przeciągnij i upuść</p>
            </div>
            <p className="text-xs text-slate-500">PNG, JPG, GIF do 10MB (skompresowane do ~2MB)</p>
          </div>
        </div>
      </div>
      
      {isCompressing && <p className="text-center text-blue-600"><i className="fas fa-spinner fa-spin mr-2"></i>Kompresowanie zdjęć...</p>}

      {data.photos.length > 0 && (
        <div>
          <h3 className="text-lg font-medium text-slate-600 mb-2">Podgląd zdjęć ({data.photos.length}/10)</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {data.photos.map((photo) => (
              <div key={photo.id} className="relative group">
                <img src={photo.dataUrl} alt="Podgląd" className="w-full h-32 object-cover rounded-md shadow-md" />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                   <button onClick={() => removePhoto(photo.id)} className="absolute top-1 right-1 bg-red-600 text-white rounded-full h-8 w-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <i className="fa-solid fa-trash"></i>
                  </button>
                  <p className="absolute bottom-1 left-1 text-white text-xs bg-black bg-opacity-50 px-1 rounded opacity-0 group-hover:opacity-100">{photo.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoStep;
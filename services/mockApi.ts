
import { ReportData } from '../types';

export const submitReport = async (report: ReportData): Promise<{success: boolean; reportId: string}> => {
  console.log("Submitting report to mock API...");
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // In a real app, this would be an API call to Google Sheets/Drive
  // For now, we log it to the console
  const googleSheetRow = {
    Timestamp: new Date().toISOString(),
    ID_obiektu: report.objectId,
    Typ_obiektu: report.objectType,
    GPS_lat: report.geolocation.lat,
    GPS_lng: report.geolocation.lng,
    Link_GoogleMaps: `https://maps.google.com/?q=${report.geolocation.lat},${report.geolocation.lng}`,
    Status_kategorii: report.status,
    Inspektor: report.inspector,
    Przyczółki_stan: report.abutments.state,
    Przyczółki_uwagi: report.abutments.notes,
    Podpory_stan: report.supports.state,
    Podpory_uwagi: report.supports.notes,
    Nawierzchnia_stan: report.surface.state,
    Nawierzchnia_uwagi: report.surface.notes,
    Dojazdy_stan: report.approaches.state,
    Dojazdy_uwagi: report.approaches.notes,
    Bariery_stan: report.barriers.state,
    Bariery_uwagi: report.barriers.notes,
    Łożyska_stan: report.bearings.state,
    Odwodnienie_stan: report.drainage.state,
    Warunki_użytkowania: JSON.stringify(report.conditionalUse),
    Linki_do_zdjęć: report.photos.map(p => `drive.com/link/to/${p.id}.jpg`).join(','), // Mocked links
  };

  console.log("Formatted for Google Sheets:", googleSheetRow);

  // Simulate a successful submission
  return { success: true, reportId: report.id };
};

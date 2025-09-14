
export interface Photo {
  id: string;
  dataUrl: string;
  timestamp: string;
}

export interface GeolocationState {
  lat: number | null;
  lng: number | null;
  accuracy: number | null;
  error: string | null;
}

export interface ConditionalUse {
  tonnageLimit: string;
  speedLimit: string;
  oneWay: boolean;
  passengerCarsOnly: boolean;
  other: string;
}

export interface ReportData {
  id: string;
  timestamp: string;
  objectId: string;
  objectType: string;
  inspector: string;
  photos: Photo[];
  geolocation: GeolocationState;
  abutments: { state: string; notes: string };
  supports: { state: string; notes: string };
  surface: { state: string; notes: string };
  approaches: { state: string; notes: string };
  barriers: { state: string; notes: string };
  bearings: { state: string; };
  drainage: { state: string; };
  status: string;
  conditionalUse: ConditionalUse;
}

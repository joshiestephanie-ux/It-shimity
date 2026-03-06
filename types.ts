export interface LeadEvent {
  id: string;
  service: string;
  location: string;
  timestamp: string;
  action: string;
}

export interface CityData {
  name: string;
  zip: string;
  status: 'Available' | 'Locked';
}

export type Era = 
  | 'Αρχαιότητα' 
  | 'Ρωμαϊκή' 
  | 'Μεσαίωνας' 
  | 'Βυζαντινή' 
  | 'Πυρίτιδα' 
  | 'Ναπολεόντειοι' 
  | 'Α\' Παγκόσμιος' 
  | 'Β\' Παγκόσμιος' 
  | 'Σύγχρονη';

export interface Force {
  name: string;
  commander: string;
  strength: string;
  casualties: string;
}

export interface Battle {
  id: string;
  name: string;
  date: string;
  year: number; // numerical year for timeline sorting (e.g., -480 for 480 BC)
  era: Era;
  location: string;
  description: string;
  strategy: string;
  winner: string; // The force name or 'Draw'/'Decisive'
  impact: string;
  image: string; // URL for background
  mapCoordinates?: [number, number]; // Lat, Lng
  sideA: Force;
  sideB: Force;
}

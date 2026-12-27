export interface AviationCity {
  city: string;
  iata: string;
  country: string;
  region: 'Americas' | 'Europe' | 'Asia' | 'Middle East & Africa' | 'Oceania';
  latitude: number;
  longitude: number;
}

export interface LatLon {
  latitude: number;
  longitude: number;
}

export interface RouteLeg {
  from: string;
  to: string;
  km: number;
}

export interface RouteSummary {
  stops: AviationCity[];
  legs: RouteLeg[];
  totalKm: number;
}

export declare const CITIES: AviationCity[];
export declare function findCity(query: string): AviationCity | null;
export declare function haversineKm(a: LatLon, b: LatLon): number;
export declare function greatCircleInterpolate(a: LatLon, b: LatLon, t: number): LatLon;
export declare function greatCirclePath(a: LatLon, b: LatLon, steps?: number): LatLon[];
export declare function routeSummary(stops: Array<string | AviationCity>): RouteSummary;

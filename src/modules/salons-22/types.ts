export interface SalonItem {
  id: string;
  name: string;
  district: number;
  districtName: string;
  address: string;
  phone?: string;
  instagram?: string;
  website?: string;
  experience?: string;
  services: string[];
  verified: boolean;
  lat?: number;
  lng?: number;
}

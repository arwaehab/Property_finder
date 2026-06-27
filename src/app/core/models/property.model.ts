export type PropertyType = 'Apartment' | 'Villa' | 'Studio' | 'Chalet' | 'Penthouse';

export interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  area: number;
  imageUrl?: string;
  description?: string;
}

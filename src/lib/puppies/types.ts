export interface Breeder {
  id: string;
  name: string;
  verified: boolean;
  province: string;
  memberSince: string;
  rating: number;
  totalPuppies: number;
}

export interface PuppyHealth {
  chipped: boolean;
  vaccinated: boolean;
  dewormed: boolean;
  parentsTested: boolean;
  pedigree: boolean;
}

export interface Puppy {
  id: string;
  name: string;
  breed: string;
  breedSlug: string;
  age: string;
  gender: "Reu" | "Teef";
  price: number;
  province: string;
  color: string;
  description: string;
  image: string;
  breeder: Breeder;
  health: PuppyHealth;
  available: boolean;
  featured: boolean;
  createdAt: string;
}

export interface BreedInfo {
  name: string;
  slug: string;
  emoji: string;
  count: number;
}

export interface PuppyFilters {
  breed?: string;
  province?: string;
  gender?: "Reu" | "Teef";
  minPrice?: number;
  maxPrice?: number;
  sort?: "newest" | "price-asc" | "price-desc";
}

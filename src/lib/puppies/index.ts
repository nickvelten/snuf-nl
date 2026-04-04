import { puppies } from "./data";
import type { Puppy, PuppyFilters } from "./types";

export type { Puppy, PuppyFilters, Breeder, PuppyHealth, BreedInfo } from "./types";

export function getAllPuppies(): Puppy[] {
  return puppies.filter((p) => p.available);
}

export function getFeaturedPuppies(): Puppy[] {
  return puppies.filter((p) => p.available && p.featured);
}

export function getPuppyById(id: string): Puppy | undefined {
  return puppies.find((p) => p.id === id);
}

export function filterPuppies(filters: PuppyFilters): Puppy[] {
  let result = getAllPuppies();

  if (filters.breed) {
    result = result.filter((p) => p.breedSlug === filters.breed);
  }
  if (filters.province) {
    result = result.filter((p) => p.province === filters.province);
  }
  if (filters.gender) {
    result = result.filter((p) => p.gender === filters.gender);
  }
  if (filters.minPrice !== undefined) {
    result = result.filter((p) => p.price >= filters.minPrice!);
  }
  if (filters.maxPrice !== undefined) {
    result = result.filter((p) => p.price <= filters.maxPrice!);
  }

  switch (filters.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "newest":
    default:
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
  }

  return result;
}

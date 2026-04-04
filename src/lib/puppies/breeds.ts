import type { BreedInfo } from "./types";

export const popularBreeds: BreedInfo[] = [
  { name: "Golden Retriever", slug: "golden-retriever", emoji: "\u{1F415}", count: 4 },
  { name: "Labrador", slug: "labrador", emoji: "\u{1F9AE}", count: 3 },
  { name: "Franse Bulldog", slug: "franse-bulldog", emoji: "\u{1F436}", count: 2 },
  { name: "Border Collie", slug: "border-collie", emoji: "\u{1F415}\u200D\u{1F9BA}", count: 2 },
  { name: "Cavalier King Charles", slug: "cavalier-king-charles", emoji: "\u{1F429}", count: 2 },
  { name: "Berner Sennenhond", slug: "berner-sennenhond", emoji: "\u{1F43E}", count: 1 },
  { name: "Teckel", slug: "teckel", emoji: "\u{1F415}", count: 2 },
  { name: "Australian Shepherd", slug: "australian-shepherd", emoji: "\u{1F43E}", count: 2 },
  { name: "Beagle", slug: "beagle", emoji: "\u{1F436}", count: 1 },
  { name: "Duitse Herder", slug: "duitse-herder", emoji: "\u{1F415}\u200D\u{1F9BA}", count: 1 },
  { name: "Cocker Spaniel", slug: "cocker-spaniel", emoji: "\u{1F429}", count: 1 },
  { name: "Jack Russell", slug: "jack-russell", emoji: "\u{1F436}", count: 1 },
];

export const provinces = [
  "Noord-Holland",
  "Zuid-Holland",
  "Utrecht",
  "Gelderland",
  "Noord-Brabant",
  "Limburg",
  "Overijssel",
  "Friesland",
  "Drenthe",
  "Groningen",
  "Zeeland",
  "Flevoland",
];

export const breedGradients: Record<string, [string, string]> = {
  "golden-retriever": ["#F6D365", "#FDA085"],
  "labrador": ["#A1C4FD", "#C2E9FB"],
  "franse-bulldog": ["#E0C3FC", "#8EC5FC"],
  "border-collie": ["#434343", "#767676"],
  "cavalier-king-charles": ["#F5AF19", "#F12711"],
  "berner-sennenhond": ["#2C3E50", "#4CA1AF"],
  "teckel": ["#C99B6E", "#E8B85E"],
  "australian-shepherd": ["#667EEA", "#764BA2"],
  "beagle": ["#F093FB", "#F5576C"],
  "duitse-herder": ["#4B6CB7", "#182848"],
  "cocker-spaniel": ["#FF9A76", "#FECF71"],
  "jack-russell": ["#43E97B", "#38F9D7"],
};

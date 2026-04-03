// Breed attribute scoring for the quiz
// Each attribute is scored 1-3 (1 = low fit, 2 = moderate, 3 = great fit)

export interface BreedProfile {
  name: string;
  emoji: string;
  description: string;
  // Scoring attributes mapped to quiz answers
  livingSpace: Record<string, number>;   // Step 1
  exercise: Record<string, number>;      // Step 2
  experience: Record<string, number>;    // Step 3
  family: Record<string, number>;        // Step 4
  size: Record<string, number>;          // Step 5
  coat: Record<string, number>;          // Step 6
  aloneTime: Record<string, number>;     // Step 7
  personality: Record<string, number>;   // Step 8
}

export const breeds: BreedProfile[] = [
  {
    name: "Labrador Retriever",
    emoji: "🐕",
    description: "Vriendelijk, loyaal en energiek. Perfect als gezinshond en altijd in voor een avontuur.",
    livingSpace: { apartment: 1, smallGarden: 2, bigGarden: 3, rural: 3 },
    exercise: { calm: 1, moderate: 2, active: 3, sporty: 3 },
    experience: { first: 3, some: 3, experienced: 3 },
    family: { single: 2, couple: 3, youngKids: 3, olderKids: 3 },
    size: { small: 1, medium: 1, large: 3, any: 3 },
    coat: { minimal: 2, regular: 3, enjoys: 2 },
    aloneTime: { never: 3, max4: 2, fourToSix: 1, moreThan6: 1 },
    personality: { cuddler: 2, playful: 3, sporty: 3, guard: 1 },
  },
  {
    name: "Golden Retriever",
    emoji: "🦮",
    description: "De ultieme familiehond: geduldig, intelligent en ontzettend lief. Geweldig met kinderen.",
    livingSpace: { apartment: 1, smallGarden: 2, bigGarden: 3, rural: 3 },
    exercise: { calm: 1, moderate: 2, active: 3, sporty: 3 },
    experience: { first: 3, some: 3, experienced: 3 },
    family: { single: 2, couple: 3, youngKids: 3, olderKids: 3 },
    size: { small: 1, medium: 1, large: 3, any: 3 },
    coat: { minimal: 1, regular: 2, enjoys: 3 },
    aloneTime: { never: 3, max4: 2, fourToSix: 1, moreThan6: 1 },
    personality: { cuddler: 3, playful: 3, sporty: 2, guard: 1 },
  },
  {
    name: "Cavalier King Charles Spaniel",
    emoji: "🐶",
    description: "Een echte knuffelkont die het liefst bij je op schoot zit. Kalm en aanhankelijk.",
    livingSpace: { apartment: 3, smallGarden: 3, bigGarden: 3, rural: 2 },
    exercise: { calm: 3, moderate: 3, active: 1, sporty: 1 },
    experience: { first: 3, some: 3, experienced: 2 },
    family: { single: 3, couple: 3, youngKids: 2, olderKids: 3 },
    size: { small: 3, medium: 2, large: 1, any: 3 },
    coat: { minimal: 1, regular: 3, enjoys: 3 },
    aloneTime: { never: 3, max4: 2, fourToSix: 1, moreThan6: 1 },
    personality: { cuddler: 3, playful: 2, sporty: 1, guard: 1 },
  },
  {
    name: "Franse Bulldog",
    emoji: "🐾",
    description: "Compact, grappig en vol persoonlijkheid. Een gezellige huishond die weinig ruimte nodig heeft.",
    livingSpace: { apartment: 3, smallGarden: 3, bigGarden: 2, rural: 2 },
    exercise: { calm: 3, moderate: 2, active: 1, sporty: 1 },
    experience: { first: 3, some: 3, experienced: 2 },
    family: { single: 3, couple: 3, youngKids: 2, olderKids: 3 },
    size: { small: 2, medium: 3, large: 1, any: 3 },
    coat: { minimal: 3, regular: 2, enjoys: 1 },
    aloneTime: { never: 3, max4: 2, fourToSix: 1, moreThan6: 1 },
    personality: { cuddler: 3, playful: 2, sporty: 1, guard: 1 },
  },
  {
    name: "Beagle",
    emoji: "🐕‍🦺",
    description: "Vrolijk, nieuwsgierig en sociaal. Een avontuurlijke hond die graag snuffelt en speelt.",
    livingSpace: { apartment: 1, smallGarden: 2, bigGarden: 3, rural: 3 },
    exercise: { calm: 1, moderate: 2, active: 3, sporty: 2 },
    experience: { first: 2, some: 3, experienced: 3 },
    family: { single: 2, couple: 3, youngKids: 2, olderKids: 3 },
    size: { small: 1, medium: 3, large: 1, any: 3 },
    coat: { minimal: 3, regular: 2, enjoys: 1 },
    aloneTime: { never: 3, max4: 2, fourToSix: 1, moreThan6: 1 },
    personality: { cuddler: 2, playful: 3, sporty: 2, guard: 1 },
  },
  {
    name: "Border Collie",
    emoji: "🐕",
    description: "De slimste hond ter wereld. Heeft veel mentale en fysieke uitdaging nodig.",
    livingSpace: { apartment: 1, smallGarden: 1, bigGarden: 2, rural: 3 },
    exercise: { calm: 1, moderate: 1, active: 2, sporty: 3 },
    experience: { first: 1, some: 2, experienced: 3 },
    family: { single: 2, couple: 3, youngKids: 1, olderKids: 2 },
    size: { small: 1, medium: 3, large: 1, any: 3 },
    coat: { minimal: 1, regular: 3, enjoys: 3 },
    aloneTime: { never: 3, max4: 2, fourToSix: 1, moreThan6: 1 },
    personality: { cuddler: 1, playful: 2, sporty: 3, guard: 1 },
  },
  {
    name: "Jack Russell Terrier",
    emoji: "🐾",
    description: "Klein maar dapper! Energiek, slim en altijd in voor actie.",
    livingSpace: { apartment: 2, smallGarden: 3, bigGarden: 3, rural: 3 },
    exercise: { calm: 1, moderate: 2, active: 3, sporty: 3 },
    experience: { first: 1, some: 2, experienced: 3 },
    family: { single: 2, couple: 3, youngKids: 1, olderKids: 3 },
    size: { small: 3, medium: 1, large: 1, any: 3 },
    coat: { minimal: 3, regular: 2, enjoys: 1 },
    aloneTime: { never: 3, max4: 2, fourToSix: 1, moreThan6: 1 },
    personality: { cuddler: 1, playful: 3, sporty: 3, guard: 2 },
  },
  {
    name: "Duitse Herder",
    emoji: "🐕‍🦺",
    description: "Intelligent, trouw en veelzijdig. Een werkjunkie die uitblinkt in gehoorzaamheid.",
    livingSpace: { apartment: 1, smallGarden: 1, bigGarden: 3, rural: 3 },
    exercise: { calm: 1, moderate: 1, active: 3, sporty: 3 },
    experience: { first: 1, some: 2, experienced: 3 },
    family: { single: 3, couple: 3, youngKids: 2, olderKids: 3 },
    size: { small: 1, medium: 1, large: 3, any: 3 },
    coat: { minimal: 1, regular: 3, enjoys: 3 },
    aloneTime: { never: 3, max4: 2, fourToSix: 1, moreThan6: 1 },
    personality: { cuddler: 1, playful: 2, sporty: 3, guard: 3 },
  },
  {
    name: "Berner Sennenhond",
    emoji: "🐶",
    description: "Zachtaardig reuzenras. Kalm, trouw en dol op het gezin. Een echte teddybeer.",
    livingSpace: { apartment: 1, smallGarden: 1, bigGarden: 3, rural: 3 },
    exercise: { calm: 2, moderate: 3, active: 2, sporty: 1 },
    experience: { first: 2, some: 3, experienced: 3 },
    family: { single: 2, couple: 3, youngKids: 3, olderKids: 3 },
    size: { small: 1, medium: 1, large: 3, any: 3 },
    coat: { minimal: 1, regular: 2, enjoys: 3 },
    aloneTime: { never: 3, max4: 2, fourToSix: 1, moreThan6: 1 },
    personality: { cuddler: 3, playful: 2, sporty: 1, guard: 2 },
  },
  {
    name: "Teckel",
    emoji: "🌭",
    description: "Klein, eigenwijs en moedig. Een karakter met korte pootjes die overal bij wil zijn.",
    livingSpace: { apartment: 3, smallGarden: 3, bigGarden: 3, rural: 3 },
    exercise: { calm: 2, moderate: 3, active: 2, sporty: 1 },
    experience: { first: 2, some: 3, experienced: 3 },
    family: { single: 3, couple: 3, youngKids: 1, olderKids: 2 },
    size: { small: 3, medium: 1, large: 1, any: 3 },
    coat: { minimal: 2, regular: 3, enjoys: 2 },
    aloneTime: { never: 3, max4: 2, fourToSix: 2, moreThan6: 1 },
    personality: { cuddler: 2, playful: 3, sporty: 1, guard: 2 },
  },
  {
    name: "Maltezer",
    emoji: "🐩",
    description: "Elegant, vrolijk en aanhankelijk. Een echte schoonheid die graag verwend wordt.",
    livingSpace: { apartment: 3, smallGarden: 3, bigGarden: 2, rural: 1 },
    exercise: { calm: 3, moderate: 2, active: 1, sporty: 1 },
    experience: { first: 3, some: 3, experienced: 2 },
    family: { single: 3, couple: 3, youngKids: 1, olderKids: 2 },
    size: { small: 3, medium: 1, large: 1, any: 3 },
    coat: { minimal: 1, regular: 2, enjoys: 3 },
    aloneTime: { never: 3, max4: 2, fourToSix: 1, moreThan6: 1 },
    personality: { cuddler: 3, playful: 2, sporty: 1, guard: 1 },
  },
  {
    name: "Shih Tzu",
    emoji: "🐾",
    description: "Rustig, vriendelijk en koninklijk. Een gezelschapshond pur sang die het liefst bij je is.",
    livingSpace: { apartment: 3, smallGarden: 3, bigGarden: 2, rural: 1 },
    exercise: { calm: 3, moderate: 2, active: 1, sporty: 1 },
    experience: { first: 3, some: 3, experienced: 2 },
    family: { single: 3, couple: 3, youngKids: 1, olderKids: 2 },
    size: { small: 3, medium: 1, large: 1, any: 3 },
    coat: { minimal: 1, regular: 2, enjoys: 3 },
    aloneTime: { never: 3, max4: 2, fourToSix: 1, moreThan6: 1 },
    personality: { cuddler: 3, playful: 1, sporty: 1, guard: 1 },
  },
  {
    name: "Australian Shepherd",
    emoji: "🐕",
    description: "Energiek, slim en veelzijdig. Uitstekend in hondensport en altijd klaar voor actie.",
    livingSpace: { apartment: 1, smallGarden: 1, bigGarden: 3, rural: 3 },
    exercise: { calm: 1, moderate: 1, active: 3, sporty: 3 },
    experience: { first: 1, some: 2, experienced: 3 },
    family: { single: 2, couple: 3, youngKids: 2, olderKids: 3 },
    size: { small: 1, medium: 3, large: 1, any: 3 },
    coat: { minimal: 1, regular: 2, enjoys: 3 },
    aloneTime: { never: 3, max4: 2, fourToSix: 1, moreThan6: 1 },
    personality: { cuddler: 1, playful: 3, sporty: 3, guard: 1 },
  },
  {
    name: "Pomeranian",
    emoji: "🐾",
    description: "Klein pluizig bolletje met een groot karakter. Levendig, alert en heel aanhankelijk.",
    livingSpace: { apartment: 3, smallGarden: 3, bigGarden: 2, rural: 1 },
    exercise: { calm: 3, moderate: 2, active: 1, sporty: 1 },
    experience: { first: 2, some: 3, experienced: 2 },
    family: { single: 3, couple: 3, youngKids: 1, olderKids: 2 },
    size: { small: 3, medium: 1, large: 1, any: 3 },
    coat: { minimal: 1, regular: 2, enjoys: 3 },
    aloneTime: { never: 3, max4: 2, fourToSix: 1, moreThan6: 1 },
    personality: { cuddler: 3, playful: 2, sporty: 1, guard: 2 },
  },
  {
    name: "Siberische Husky",
    emoji: "🐺",
    description: "Avontuurlijk, onafhankelijk en atletisch. Gemaakt voor actieve baasjes die van buiten houden.",
    livingSpace: { apartment: 1, smallGarden: 1, bigGarden: 2, rural: 3 },
    exercise: { calm: 1, moderate: 1, active: 2, sporty: 3 },
    experience: { first: 1, some: 1, experienced: 3 },
    family: { single: 2, couple: 2, youngKids: 1, olderKids: 2 },
    size: { small: 1, medium: 2, large: 3, any: 3 },
    coat: { minimal: 1, regular: 2, enjoys: 3 },
    aloneTime: { never: 3, max4: 1, fourToSix: 1, moreThan6: 1 },
    personality: { cuddler: 1, playful: 2, sporty: 3, guard: 1 },
  },
  {
    name: "Boxer",
    emoji: "🐕",
    description: "Speels, energiek en dol op kinderen. Een clown in een gespierd lichaam.",
    livingSpace: { apartment: 1, smallGarden: 2, bigGarden: 3, rural: 3 },
    exercise: { calm: 1, moderate: 2, active: 3, sporty: 3 },
    experience: { first: 2, some: 3, experienced: 3 },
    family: { single: 2, couple: 3, youngKids: 3, olderKids: 3 },
    size: { small: 1, medium: 1, large: 3, any: 3 },
    coat: { minimal: 3, regular: 2, enjoys: 1 },
    aloneTime: { never: 3, max4: 2, fourToSix: 1, moreThan6: 1 },
    personality: { cuddler: 2, playful: 3, sporty: 2, guard: 3 },
  },
  {
    name: "Cocker Spaniel",
    emoji: "🐶",
    description: "Vrolijk, zachtaardig en aanhankelijk. Een veelzijdige hond die overal blij mee is.",
    livingSpace: { apartment: 2, smallGarden: 3, bigGarden: 3, rural: 3 },
    exercise: { calm: 1, moderate: 3, active: 3, sporty: 2 },
    experience: { first: 3, some: 3, experienced: 3 },
    family: { single: 2, couple: 3, youngKids: 3, olderKids: 3 },
    size: { small: 1, medium: 3, large: 1, any: 3 },
    coat: { minimal: 1, regular: 2, enjoys: 3 },
    aloneTime: { never: 3, max4: 2, fourToSix: 1, moreThan6: 1 },
    personality: { cuddler: 3, playful: 3, sporty: 2, guard: 1 },
  },
  {
    name: "Stabyhoun",
    emoji: "🐕",
    description: "Zeldzaam Nederlands ras: rustig, trouw en veelzijdig. Een echte allrounder.",
    livingSpace: { apartment: 1, smallGarden: 2, bigGarden: 3, rural: 3 },
    exercise: { calm: 1, moderate: 3, active: 3, sporty: 2 },
    experience: { first: 3, some: 3, experienced: 3 },
    family: { single: 2, couple: 3, youngKids: 3, olderKids: 3 },
    size: { small: 1, medium: 3, large: 1, any: 3 },
    coat: { minimal: 1, regular: 3, enjoys: 2 },
    aloneTime: { never: 3, max4: 2, fourToSix: 2, moreThan6: 1 },
    personality: { cuddler: 2, playful: 3, sporty: 2, guard: 2 },
  },
  {
    name: "Rottweiler",
    emoji: "🐕‍🦺",
    description: "Krachtig, zelfverzekerd en loyaal. Een beschermer met een zacht hart voor zijn gezin.",
    livingSpace: { apartment: 1, smallGarden: 1, bigGarden: 3, rural: 3 },
    exercise: { calm: 1, moderate: 2, active: 3, sporty: 3 },
    experience: { first: 1, some: 1, experienced: 3 },
    family: { single: 3, couple: 3, youngKids: 1, olderKids: 2 },
    size: { small: 1, medium: 1, large: 3, any: 3 },
    coat: { minimal: 3, regular: 2, enjoys: 1 },
    aloneTime: { never: 3, max4: 2, fourToSix: 2, moreThan6: 1 },
    personality: { cuddler: 1, playful: 2, sporty: 2, guard: 3 },
  },
  {
    name: "Chihuahua",
    emoji: "🐾",
    description: "De kleinste hond met de grootste persoonlijkheid. Dapper, loyaal en vol karakter.",
    livingSpace: { apartment: 3, smallGarden: 3, bigGarden: 2, rural: 1 },
    exercise: { calm: 3, moderate: 2, active: 1, sporty: 1 },
    experience: { first: 2, some: 3, experienced: 2 },
    family: { single: 3, couple: 3, youngKids: 1, olderKids: 2 },
    size: { small: 3, medium: 1, large: 1, any: 3 },
    coat: { minimal: 3, regular: 2, enjoys: 1 },
    aloneTime: { never: 3, max4: 2, fourToSix: 1, moreThan6: 1 },
    personality: { cuddler: 3, playful: 2, sporty: 1, guard: 2 },
  },
];

// Quiz step definitions
export interface QuizOption {
  id: string;
  label: string;
  description: string;
  icon: string;
}

export interface QuizStep {
  id: string;
  question: string;
  attribute: keyof Pick<BreedProfile, "livingSpace" | "exercise" | "experience" | "family" | "size" | "coat" | "aloneTime" | "personality">;
  options: QuizOption[];
}

export const quizSteps: QuizStep[] = [
  {
    id: "living",
    question: "Wat is jouw woonsituatie?",
    attribute: "livingSpace",
    options: [
      { id: "apartment", label: "Appartement", description: "Geen eigen tuin", icon: "🏢" },
      { id: "smallGarden", label: "Huis met kleine tuin", description: "Stadstuin of rijtjeshuis", icon: "🏡" },
      { id: "bigGarden", label: "Huis met grote tuin", description: "Ruime tuin om te spelen", icon: "🏠" },
      { id: "rural", label: "Boerderij / buitengebied", description: "Veel ruimte en natuur", icon: "🌾" },
    ],
  },
  {
    id: "exercise",
    question: "Hoeveel beweging kun je bieden?",
    attribute: "exercise",
    options: [
      { id: "calm", label: "Rustig", description: "1-2 korte wandelingen per dag", icon: "🚶" },
      { id: "moderate", label: "Gemiddeld", description: "1-2 uur per dag", icon: "🚶‍♂️" },
      { id: "active", label: "Actief", description: "2+ uur, hardlopen, fietsen", icon: "🏃" },
      { id: "sporty", label: "Sportief", description: "Hondensport, lange wandelingen", icon: "⛰️" },
    ],
  },
  {
    id: "experience",
    question: "Hoeveel ervaring heb je met honden?",
    attribute: "experience",
    options: [
      { id: "first", label: "Eerste hond", description: "Ik heb nog nooit een hond gehad", icon: "🌱" },
      { id: "some", label: "Enige ervaring", description: "Opgegroeid met honden of hond gehad", icon: "🌿" },
      { id: "experienced", label: "Ervaren", description: "Meerdere honden gehad", icon: "🌳" },
    ],
  },
  {
    id: "family",
    question: "Wat is jouw gezinssituatie?",
    attribute: "family",
    options: [
      { id: "single", label: "Alleenstaand", description: "Ik woon alleen", icon: "👤" },
      { id: "couple", label: "Stel zonder kinderen", description: "Samen met partner", icon: "👫" },
      { id: "youngKids", label: "Gezin met jonge kinderen", description: "Kinderen van 0-6 jaar", icon: "👶" },
      { id: "olderKids", label: "Gezin met oudere kinderen", description: "Kinderen van 7+", icon: "👦" },
    ],
  },
  {
    id: "size",
    question: "Welke grootte heeft jouw voorkeur?",
    attribute: "size",
    options: [
      { id: "small", label: "Klein", description: "Tot 10 kg", icon: "🐾" },
      { id: "medium", label: "Middel", description: "10-25 kg", icon: "🐕" },
      { id: "large", label: "Groot", description: "25-45 kg", icon: "🦮" },
      { id: "any", label: "Maakt niet uit", description: "Grootte is geen probleem", icon: "✨" },
    ],
  },
  {
    id: "coat",
    question: "Hoeveel vachtonderhoud wil je doen?",
    attribute: "coat",
    options: [
      { id: "minimal", label: "Zo min mogelijk", description: "Korte, makkelijke vacht", icon: "✂️" },
      { id: "regular", label: "Regelmatig borstelen", description: "Een paar keer per week is prima", icon: "🪮" },
      { id: "enjoys", label: "Ik vind verzorging leuk", description: "Uitgebreid onderhoud is geen probleem", icon: "💇" },
    ],
  },
  {
    id: "aloneTime",
    question: "Hoeveel uren is de hond alleen?",
    attribute: "aloneTime",
    options: [
      { id: "never", label: "Bijna nooit", description: "Ik werk thuis of ben veel thuis", icon: "🏠" },
      { id: "max4", label: "Max 4 uur per dag", description: "Parttime of flexibel werk", icon: "⏰" },
      { id: "fourToSix", label: "4-6 uur per dag", description: "Fulltime werk, maar niet te lang", icon: "🕐" },
      { id: "moreThan6", label: "Meer dan 6 uur", description: "Ik ben de hele dag weg", icon: "🏢" },
    ],
  },
  {
    id: "personality",
    question: "Wat zoek je het meest in een hond?",
    attribute: "personality",
    options: [
      { id: "cuddler", label: "Een rustige knuffelaar", description: "Lekker samen op de bank", icon: "🛋️" },
      { id: "playful", label: "Een speelse metgezel", description: "Altijd in voor een spelletje", icon: "🎾" },
      { id: "sporty", label: "Een sportieve partner", description: "Samen rennen en bewegen", icon: "🏃‍♂️" },
      { id: "guard", label: "Een waakse beschermer", description: "Alert en beschermend", icon: "🛡️" },
    ],
  },
];

// Calculate breed scores based on answers
export function calculateResults(answers: Record<string, string>): Array<{ breed: BreedProfile; score: number; percentage: number }> {
  const maxPossibleScore = Object.keys(answers).length * 3;

  const scored = breeds.map((breed) => {
    let score = 0;

    for (const step of quizSteps) {
      const answerId = answers[step.id];
      if (answerId && breed[step.attribute]) {
        const attributeScores = breed[step.attribute] as Record<string, number>;
        score += attributeScores[answerId] || 0;
      }
    }

    return {
      breed,
      score,
      percentage: Math.round((score / maxPossibleScore) * 100),
    };
  });

  // Sort by score descending and return top results
  scored.sort((a, b) => b.score - a.score);

  return scored;
}

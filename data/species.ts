export interface Species {
  genus: string;
  species: string;
  commonName?: string;
  type: "terrestrial" | "arboreal" | "fossorial";
}

const speciesList: Species[] = [
  { genus: "Acanthoscurria", species: "geniculata", commonName: "Brazilian white knee", type: "terrestrial" },
  { genus: "Aphonopelma", species: "chalcodes", commonName: "Arizona blonde", type: "terrestrial" },
  { genus: "Aphonopelma", species: "seemanni", commonName: "Costa Rican zebra", type: "terrestrial" },
  { genus: "Avicularia", species: "avicularia", commonName: "Pink toe", type: "arboreal" },
  { genus: "Birupes", species: "simoroxigorum", commonName: "Neon blue leg", type: "fossorial" },
  { genus: "Brachypelma", species: "hamorii", commonName: "Mexican red knee", type: "terrestrial" },
  { genus: "Brachypelma", species: "auratum", commonName: "Mexican flame knee", type: "terrestrial" },
  { genus: "Brachypelma", species: "boehmei", commonName: "Mexican fireleg", type: "terrestrial" },
  { genus: "Caribena", species: "versicolor", commonName: "Antilles pink toe", type: "arboreal" },
  { genus: "Ceratogyrus", species: "darlingi", commonName: "Rear horned baboon", type: "terrestrial" },
  { genus: "Ceratogyrus", species: "marshalli", commonName: "Straight horned baboon", type: "fossorial" },
  { genus: "Chilobrachys", species: "fimbriatus", commonName: "Indian violet", type: "fossorial" },
  { genus: "Chromatopelma", species: "cyaneopubescens", commonName: "Green bottle blue (GBB)", type: "terrestrial" },
  { genus: "Cyriopagopus", species: "lividus", commonName: "Cobalt blue", type: "fossorial" },
  { genus: "Cyriopagopus", species: "schmidti", commonName: "Chinese bird spider", type: "fossorial" },
  { genus: "Davus", species: "pentaloris", commonName: "Guatemalan tiger rump", type: "terrestrial" },
  { genus: "Dolichothele", species: "diamantinensis", commonName: "Brazilian blue dwarf beauty", type: "terrestrial" },
  { genus: "Ephebopus", species: "murinus", commonName: "Skeleton tarantula", type: "fossorial" },
  { genus: "Grammostola", species: "pulchra", commonName: "Brazilian black", type: "terrestrial" },
  { genus: "Grammostola", species: "pulchripes", commonName: "Chaco golden knee", type: "terrestrial" },
  { genus: "Grammostola", species: "rosea", commonName: "Chilean rose hair", type: "terrestrial" },
  { genus: "Hapalopus", species: "sp. Colombia large", commonName: "Pumpkin patch (large)", type: "terrestrial" },
  { genus: "Hapalopus", species: "sp. Colombia small", commonName: "Pumpkin patch (small)", type: "terrestrial" },
  { genus: "Harpactira", species: "pulchripes", commonName: "Golden blue leg baboon", type: "terrestrial" },
  { genus: "Heteroscodra", species: "maculata", commonName: "Togo starburst baboon", type: "arboreal" },
  { genus: "Heterothele", species: "villosella", commonName: "Tanzanian dwarf chestnut baboon", type: "terrestrial" },
  { genus: "Homoeomma", species: "chilensis", commonName: "Chilean flame dwarf", type: "terrestrial" },
  { genus: "Lasiodora", species: "parahybana", commonName: "Salmon pink birdeater", type: "terrestrial" },
  { genus: "Lasiodora", species: "difficilis", commonName: "Brazilian fire red", type: "terrestrial" },
  { genus: "Monocentropus", species: "balfouri", commonName: "Socotra Island blue baboon", type: "terrestrial" },
  { genus: "Nhandu", species: "chromatus", commonName: "Brazilian red and white", type: "terrestrial" },
  { genus: "Nhandu", species: "tripepii", commonName: "Brazilian giant blonde", type: "terrestrial" },
  { genus: "Omothymus", species: "violaceopes", commonName: "Singapore blue", type: "arboreal" },
  { genus: "Ornithoctonus", species: "aureotibialis", commonName: "Thai gold fringe", type: "fossorial" },
  { genus: "Pamphobeteus", species: "antinous", commonName: "Bolivian blue leg", type: "terrestrial" },
  { genus: "Pamphobeteus", species: "sp. Machala", commonName: "Machala purple", type: "terrestrial" },
  { genus: "Pamphobeteus", species: "sp. Cascada", type: "terrestrial" },
  { genus: "Pamphobeteus", species: "sp. Duran", type: "terrestrial" },
  { genus: "Phormictopus", species: "cancerides", commonName: "Haitian brown", type: "terrestrial" },
  { genus: "Phormingochilus", species: "arboricola", commonName: "Borneo black", type: "arboreal" },
  { genus: "Poecilotheria", species: "metallica", commonName: "Gooty sapphire ornamental", type: "arboreal" },
  { genus: "Poecilotheria", species: "regalis", commonName: "Indian ornamental", type: "arboreal" },
  { genus: "Poecilotheria", species: "rufilata", commonName: "Red slate ornamental", type: "arboreal" },
  { genus: "Psalmopoeus", species: "irminia", commonName: "Venezuelan suntiger", type: "arboreal" },
  { genus: "Psalmopoeus", species: "cambridgei", commonName: "Trinidad chevron", type: "arboreal" },
  { genus: "Pterinochilus", species: "murinus", commonName: "Orange baboon tarantula (OBT)", type: "terrestrial" },
  { genus: "Stromatopelma", species: "calceatum", commonName: "Feather leg baboon", type: "arboreal" },
  { genus: "Theraphosa", species: "stirmi", commonName: "Burgundy goliath birdeater", type: "terrestrial" },
  { genus: "Theraphosa", species: "blondi", commonName: "Goliath birdeater", type: "terrestrial" },
  { genus: "Thrixopelma", species: "ockerti", commonName: "Peruvian flame rump", type: "terrestrial" },
  { genus: "Tliltocatl", species: "albopilosus", commonName: "Curly hair", type: "terrestrial" },
  { genus: "Tliltocatl", species: "vagans", commonName: "Mexican red rump", type: "terrestrial" },
  { genus: "Typhochlaena", species: "seladonia", commonName: "Brazilian jewel", type: "arboreal" },
  { genus: "Xenesthis", species: "immanis", commonName: "Colombian lesser black", type: "terrestrial" },
  { genus: "Ybyrapora", species: "diversipes", commonName: "Amazon sapphire pink toe", type: "arboreal" },
];

export function searchSpecies(query: string): Species[] {
  const q = query.toLowerCase().trim();
  if (q.length === 0) return [];
  return speciesList.filter((s) => {
    const full = (s.genus + " " + s.species).toLowerCase();
    const common = (s.commonName || "").toLowerCase();
    return full.includes(q) || common.includes(q);
  }).slice(0, 10);
}

export function getFullName(s: Species): string {
  return s.genus + " " + s.species;
}

export default speciesList;

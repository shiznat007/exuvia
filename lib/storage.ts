import AsyncStorage from "@react-native-async-storage/async-storage";

export interface Specimen {
  id: string;
  genus: string;
  species: string;
  commonName?: string;
  type: string;
  nickname?: string;
  sex: string;
  legspan?: string;
  createdAt: string;
}

const SPECIMENS_KEY = "exuvia_specimens";

export async function getSpecimens(): Promise<Specimen[]> {
  try {
    const data = await AsyncStorage.getItem(SPECIMENS_KEY);
    if (data) return JSON.parse(data);
    return [];
  } catch {
    return [];
  }
}

export async function saveSpecimen(specimen: Specimen): Promise<void> {
  const existing = await getSpecimens();
  existing.unshift(specimen);
  await AsyncStorage.setItem(SPECIMENS_KEY, JSON.stringify(existing));
}

export async function deleteSpecimen(id: string): Promise<void> {
  const existing = await getSpecimens();
  const filtered = existing.filter((s) => s.id !== id);
  await AsyncStorage.setItem(SPECIMENS_KEY, JSON.stringify(filtered));
}

import { onValue, push, ref, remove, serverTimestamp, set, update } from "firebase/database";
import { Species, SpeciesFormValues } from "../types/species";
import { db } from "./firebaseConfig";

const SPECIES_PATH = "species";

export const addSpecies = async (values: SpeciesFormValues): Promise<string> => {
  const speciesRef = ref(db, SPECIES_PATH);
  const newRef = push(speciesRef);
  await set(newRef, {
    ...values,
    createdAt: serverTimestamp(),
  });
  return newRef.key as string;
};

export const updateSpecies = async (
  id: string,
  data: Partial<SpeciesFormValues>
): Promise<void> => {
  const speciesRef = ref(db, `${SPECIES_PATH}/${id}`);
  await update(speciesRef, data);
};

export const deleteSpecies = async (id: string): Promise<void> => {
  const speciesRef = ref(db, `${SPECIES_PATH}/${id}`);
  await remove(speciesRef);
};

export const subscribeToSpecies = (
  callback: (species: Species[]) => void
): (() => void) => {
  const speciesRef = ref(db, SPECIES_PATH);
  const unsubscribe = onValue(speciesRef, (snapshot) => {
    const data = snapshot.val();
    if (!data) {
      callback([]);
      return;
    }
    const list: Species[] = Object.entries(data).map(([id, value]) => ({
      id,
      ...(value as Omit<Species, "id">),
    }));
    list.sort((a, b) => b.createdAt - a.createdAt);
    callback(list);
  });
  return unsubscribe;
};

import { readFromLS, saveToLS, PLANTS_KEY } from "./storage.js";

export function findPlant(plantId) {
  return readFromLS(PLANTS_KEY).find((plant) => String(plant.id) === String(plantId));
}

export function addPlant(plant) {
  const plants = readFromLS(PLANTS_KEY);
  const existingPlant = plants.find((element) =>
    element.name.trim().toLowerCase() === plant.name.trim().toLowerCase()
  );
  if (existingPlant) {
    existingPlant.quantity += plant.quantity;
  } else {
    plants.push({ ...plant, id: crypto.randomUUID() });
  }
  saveToLS(PLANTS_KEY, plants);
}

export function deletePlant(plantId) {
  const plants = readFromLS(PLANTS_KEY).filter((plant) => String(plant.id) !== String(plantId));
  saveToLS(PLANTS_KEY, plants);
}

export function editPlant(updatedPlant) {
  const plants = readFromLS(PLANTS_KEY);
  const plant = plants.find((element) => String(element.id) === String(updatedPlant.id));
  if (!plant) throw new Error("Plante introuvable.");
  const duplicate = plants.some((element) =>
    String(element.id) !== String(plant.id) &&
    element.name.trim().toLowerCase() === updatedPlant.name.trim().toLowerCase()
  );
  if (duplicate) throw new Error("Une autre plante porte déjà ce nom.");
  Object.assign(plant, updatedPlant, { id: plant.id });
  saveToLS(PLANTS_KEY, plants);
}

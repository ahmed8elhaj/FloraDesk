import { saveToLS, readFromLS, PLANTS_KEY } from "./storage.js";
export async function getPlants() {
  if (localStorage.getItem(PLANTS_KEY) !== null) {
    readFromLS(PLANTS_KEY);
    return;
  }
  const response = await fetch("./data/plants.json");

  if (!response.ok) {
    throw new Error("Unable to load Plants: " + response.status);
  }
  const data = await response.json();

  const plants = data.plants;
  if (!Array.isArray(plants)) throw new Error("Format JSON invalide.");
  saveToLS(PLANTS_KEY, plants);
}

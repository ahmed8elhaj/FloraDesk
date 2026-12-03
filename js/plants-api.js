import { saveToLS,readFromLS, PLANTS_KEY } from "./storage.js";
export async function getPlants() {
  if (localStorage.getItem(PLANTS_KEY) !== null) return;
  const response = await fetch("./data/plants.json");

  if (!response.ok) {
    throw new Error("Unable to load Plants: " + response.status);
  }
  const data = await response.json();

  const plants = data.plants;
  saveToLS(PLANTS_KEY, plants);
}

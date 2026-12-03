import { saveToLS, readFromLS, PLANTS_KEY } from "./storage.js";
import{createPlantes}from './main.js'



export function validatePlant(plant) {
  const nameRegex = /^[\p{L}][\p{L} '-]{1,59}$/u;

  const scientificNameRegex = /^[\p{L}][\p{L} .'-]{1,99}$/u;

  const imageRegex = /^https?:\/\/\S+$/i;

  if (!nameRegex.test(plant.name.trim())) {
    return "Le nom de la plante est invalide.";
  }

  if (!scientificNameRegex.test(plant.scientificName.trim())) {
    return "Le nom scientifique est invalide.";
  }

  if (plant.category === "") {
    return "Veuillez choisir une catégorie.";
  }

  if (plant.exposition === "") {
    return "Veuillez choisir une exposition.";
  }

  if (plant.watering === "") {
    return "Veuillez choisir un arrosage.";
  }

  if (!Number.isInteger(plant.quantity) || plant.quantity < 0) {
    return "La quantité doit être un entier positif ou nul.";
  }

  if (!Number.isFinite(plant.price) || plant.price < 0) {
    return "Le prix doit être un nombre positif ou nul.";
  }

  if (!imageRegex.test(plant.image)) {
    return "L'URL de l'image est invalide.";
  }

  try {
    new URL(plant.image);
  } catch {
    return "L'URL de l'image est invalide.";
  }
  return null;
}

export function isPlantExists(plant) {
  const plants = readFromLS(PLANTS_KEY);
const existingPlant = plants.find((element) => {
  return (element.name.trim().toLowerCase() ===plant.name.trim().toLowerCase()
  );
});
  if (existingPlant === undefined) {
    plant.id = crypto.randomUUID();
    plants.push(plant);
  } else {
    existingPlant.quantity = existingPlant.quantity + plant.quantity;
  }
  saveToLS(PLANTS_KEY, plants);
  createPlantes();
}

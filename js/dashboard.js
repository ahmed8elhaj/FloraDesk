import { saveToLS, readFromLS, PLANTS_KEY } from "./storage.js";
import { agriculturalAdvice } from "./weather-condition.js";
import { plantForm } from "./main.js";
import { openPlantForm } from "./ui.js";
const totalReferences = document.getElementById("total-references");
const totalStock = document.getElementById("total-stock");
const stockValue = document.getElementById("stock-value");
const weatherAdvice = document.getElementById("weather-advice");

export function updateDashboard() {
  const plants = readFromLS(PLANTS_KEY);
  totalReferences.innerHTML = "";
  totalStock.innerHTML = "";
  stockValue.innerHTML = "";
  totalReferences.innerText = plants.length;
  totalStock.innerText = calculStockTotal(plants).toLocaleString("fr-FR");
  stockValue.innerText =
    calculStockValue(plants).toLocaleString("fr-FR") + " DH";
}

function calculStockTotal(plants) {
  let total = 0;
  plants.forEach((element) => {
    total = total + element.quantity;
  });
  return total;
}

function calculStockValue(plants) {
  let total = 0;
  plants.forEach((element) => {
    total = total + element.quantity * element.price;
  });
  return total;
}

export function updateConseilAgricole(temp, wind, precip) {
  let advice = "normal";

  if (temp <= 0) {
    advice = "frost";
  } else if (wind >= 39) {
    advice = "wind";
  } else if (precip > 0) {
    advice = "rain";
  } else if (temp >= 35) {
    advice = "heat";
  }

  weatherAdvice.innerText = agriculturalAdvice[advice];
}

export function deletePlant(plantId) {
  let plants = readFromLS(PLANTS_KEY);
  plants = plants.filter((element) => {
    return element.id !== plantId;
  });
  saveToLS(PLANTS_KEY, plants);
}

export function prepareEditPlant(plantId) {
  let plants = readFromLS(PLANTS_KEY);
  let plant = plants.find((element) => {
    return element.id === plantId;
  });
  if (!plant) return;
  Object.entries(plant).forEach(([key, value]) => {
    if (plantForm.elements[key]) {
      plantForm.elements[key].value = value;
    }
  });
  openPlantForm();

}

export function editPlant(updatedPlant) {
  const plants = readFromLS(PLANTS_KEY);

  const plant = plants.find((element) => {
    return element.id === updatedPlant.id;
  });

  if (!plant) return;

  Object.assign(plant, updatedPlant);

  saveToLS(PLANTS_KEY, plants);
}

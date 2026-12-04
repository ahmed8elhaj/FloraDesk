import { readFromLS, PLANTS_KEY } from "./storage.js";
import { agriculturalAdvice } from "./weather-condition.js";
const totalReferences = document.getElementById("total-references");
const totalStock = document.getElementById("total-stock");
const stockValue = document.getElementById("stock-value");
const weatherAdvice = document.getElementById("weather-advice");

export function updateDashboard() {
  const plants = readFromLS(PLANTS_KEY);
  totalReferences.innerText = plants.length;
  totalStock.innerText = calculStockTotal(plants).toLocaleString("fr-FR");
  stockValue.innerText =
    calculStockValue(plants).toLocaleString("fr-FR") + " DH";
}

export function calculStockTotal(plants) {
  return plants.reduce((total, plant) => total + plant.quantity, 0);
}

export function calculStockValue(plants) {
  return plants.reduce(
    (total, plant) => total + plant.quantity * plant.price,
    0,
  );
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

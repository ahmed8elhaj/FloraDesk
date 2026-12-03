import {
  createCategoryButton,
  createPlanteArticle,
  plantsContainer,
} from "./ui.js";
import { getPlants } from "./plants-api.js";
import { readFromLS, PLANTS_KEY } from "./storage.js";
import { openPlantForm, closePlantForm } from "./ui.js";
import { getPlantFormData } from "./ui.js";
import { validatePlant, isPlantExists } from "./validation.js";
import { createCategoryOption } from "./ui.js";
import {
  updateDashboard,
  updateConseilAgricole,
  deletePlant,
  prepareEditPlant,
  editPlant,
} from "./dashboard.js";
import { getGeocoding, getWeather } from "./weather-api.js";
import { updateWeatherDashboard } from "./ui.js";
import { searchPlant } from "./filters.js";

const addPlantBtn = document.getElementById("add-plant-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const cancelFormBtn = document.getElementById("cancel-form-btn");
export const plantForm = document.getElementById("plant-form");

const weatherCity = document.getElementById("weather-city");
const searchInput= document.getElementById('search-input')

addPlantBtn.addEventListener("click", () => {
  plantForm.reset();
  document.getElementById("plant-id").value = "";
  openPlantForm();
});
closeModalBtn.addEventListener("click", closePlantForm);
cancelFormBtn.addEventListener("click", closePlantForm);

plantForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const newPlant = getPlantFormData();
  const error = validatePlant(newPlant);
  if (error !== null) {
    Swal.fire({
      icon: "error",
      title: "Données invalides",
      text: error,
    });
    return;
  }
  if (newPlant.id) {
    editPlant(newPlant);
    createPlantes();
  } else {
    isPlantExists(newPlant);
  }
  plantForm.reset();
  closePlantForm();
});

weatherCity.addEventListener("change", async (event) => {
  let data = await getGeocoding(event.target.value);
  let latitude = data.results[0].latitude;
  let longitude = data.results[0].longitude;
  let weather = await getWeather(latitude, longitude);
  updateWeatherDashboard(
    weather.current.temperature_2m,
    weather.current.weather_code,
    weather.current.wind_speed_10m,
    weather.current.precipitation,
    weather.current.relative_humidity_2m,
  );
  updateConseilAgricole(
    weather.current.temperature_2m,
    weather.current.wind_speed_10m,
    weather.current.precipitation,
  );
});

plantsContainer.addEventListener("click", (event) => {
  const deleteBtn = event.target.closest("button[data-action=delete]");
  const editBtn = event.target.closest("button[data-action=edit]");
  if (
    (!deleteBtn || !plantsContainer.contains(deleteBtn)) &&
    (!editBtn || !plantsContainer.contains(editBtn))
  )
    return;
  if (deleteBtn) {
    Swal.fire({
      title: "Êtes-vous sûr ?",
      text: "Cette action est irréversible !",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Oui, supprimer",
      cancelButtonText: "Annuler",
    }).then((result) => {
      if (result.isConfirmed) {
        const plantId = deleteBtn.dataset.id;
        deletePlant(plantId);
        createPlantes();
      }
    });
  } else if (editBtn) {
    const plantId = editBtn.dataset.id;
    prepareEditPlant(plantId);
  }
});

searchInput.addEventListener('input',event=>{
  let searchValue= searchInput.value.trim().toLowerCase()
  searchPlant(searchValue)
})


function createCategory() {
  const plants = readFromLS(PLANTS_KEY);
  const categories = [];
  plants.forEach((element) => {
    const exists = categories.some((c) => {
      return c === element.category;
    });

    if (exists) return;

    categories.push(element.category);
  });

  categories.forEach((element) => {
    createCategoryButton(element);
    createCategoryOption(element);
  });
}
export function createPlantes() {
  const plants = readFromLS(PLANTS_KEY);
  plantsContainer.innerHTML = "";
  plants.forEach((element) => {
    createPlanteArticle(element);
  });
  updateDashboard();
}

await getPlants();
createCategory();
createPlantes();

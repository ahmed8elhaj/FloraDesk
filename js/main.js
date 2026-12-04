import {
  createCategoryButton,
  createCategoryOption,
  plantsContainer,
  plantForm,
  openPlantForm,
  closePlantForm,
  getPlantFormData,
  prepareEditPlant,
  renderPlants,
  setActiveCategory,
  updateWeatherDashboard,
  paginationContainer,
  createPaginationButtons,
} from "./ui.js";
import { getPlants } from "./plants-api.js";
import { readFromLS, PLANTS_KEY } from "./storage.js";
import { validatePlant } from "./validation.js";
import { addPlant, editPlant, deletePlant, findPlant } from "./plants.js";
import { updateDashboard, updateConseilAgricole } from "./dashboard.js";
import { getGeocoding, getWeather } from "./weather-api.js";
import { searchPlant, filtreByCategory, sortPlants } from "./filters.js";
import { getTotalPages, paginatePlants } from "./pagination.js";

const addPlantBtn = document.getElementById("add-plant-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const cancelFormBtn = document.getElementById("cancel-form-btn");
const weatherCity = document.getElementById("weather-city");
const searchInput = document.getElementById("search-input");
const categoryFilters = document.getElementById("category-filters");
const sortSelect = document.getElementById("sort-select");
let selectedCategory = "all";
let currentPage = 1;
const plantsPerPage = 12;

function createCategory() {
  const plants = readFromLS(PLANTS_KEY);
  const categories = [...new Set(plants.map((plant) => plant.category))];
  categories.forEach((category) => {
    createCategoryButton(category);
    createCategoryOption(category);
  });
}

function applyFilters() {
  let plants = readFromLS(PLANTS_KEY);
  const searchValue = searchInput.value.trim().toLowerCase();
  const sortValue = sortSelect.value;
  plants = searchPlant(plants, searchValue);
  plants = filtreByCategory(plants, selectedCategory);
  plants = sortPlants(plants, sortValue);
  const totalPages = getTotalPages(plants, plantsPerPage);
  currentPage = Math.min(currentPage, Math.max(1, totalPages));
  const paginatedPlants = paginatePlants(plants, currentPage, plantsPerPage);
  renderPlants(paginatedPlants, plants.length);
  createPaginationButtons(totalPages, currentPage);
}

function mainRender() {
  applyFilters();
  updateDashboard();
}

function handleAddClick() {
  plantForm.reset();
  document.getElementById("plant-id").value = "";
  openPlantForm();
}

function handleFormSubmit(event) {
  event.preventDefault();
  const plant = getPlantFormData();
  const error = validatePlant(plant);
  if (error !== null) {
    Swal.fire({ icon: "error", title: "Données invalides", text: error });
    return;
  }
  if (plant.id) {
    editPlant(plant);
  } else {
    addPlant(plant);
  }
  mainRender();
  plantForm.reset();
  closePlantForm();
}

async function handlePlantAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button || !plantsContainer.contains(button)) return;
  const { action, id } = button.dataset;
  if (action === "edit") {
    prepareEditPlant(findPlant(id));
  } else if (action === "delete") {
    const result = await Swal.fire({
      title: "Êtes-vous sûr ?",
      text: "Cette action est irréversible !",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Oui, supprimer",
      cancelButtonText: "Annuler",
    });
    if (result.isConfirmed) {
      deletePlant(id);
      mainRender();
    }
  }
}

function handleCategoryClick(event) {
  const button = event.target.closest("button[data-category]");
  if (!button || !categoryFilters.contains(button)) return;
  setActiveCategory(button);
  selectedCategory = button.dataset.category;
  currentPage = 1;
  applyFilters();
}

async function handleWeatherChange(event) {
  const data = await getGeocoding(event.target.value);
  if (!data.results || data.results.length === 0) {
    Swal.fire({
      icon: "error",
      title: "Ville introuvable",
      text: "Veuillez sélectionner une autre ville.",
    });
    return;
  }
  const { latitude, longitude } = data.results[0];
  const weather = await getWeather(latitude, longitude);
  const {
    temperature_2m,
    weather_code,
    wind_speed_10m,
    precipitation,
    relative_humidity_2m,
  } = weather.current;
  updateWeatherDashboard(
    temperature_2m,
    weather_code,
    wind_speed_10m,
    precipitation,
    relative_humidity_2m,
  );
  updateConseilAgricole(temperature_2m, wind_speed_10m, precipitation);
}
function resetPagination() {
  currentPage = 1;
  applyFilters();
}

addPlantBtn.addEventListener("click", handleAddClick);
closeModalBtn.addEventListener("click", closePlantForm);
cancelFormBtn.addEventListener("click", closePlantForm);
plantForm.addEventListener("submit", handleFormSubmit);
plantsContainer.addEventListener("click", handlePlantAction);
categoryFilters.addEventListener("click", handleCategoryClick);
searchInput.addEventListener("input", resetPagination);
sortSelect.addEventListener("change", resetPagination);
weatherCity.addEventListener("change", handleWeatherChange);

paginationContainer.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-page]");
  if (!button || !paginationContainer.contains(button)) return;
  currentPage = Number(button.dataset.page);
  applyFilters();
});

await getPlants();
createCategory();
mainRender();

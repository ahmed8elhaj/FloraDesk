import {
  weatherConditions,
  windConditions,
  precipitationConditions,
  humidityConditions,
} from "./weather-condition.js";

const categoryFilters = document.getElementById("category-filters");
export const plantsContainer = document.getElementById("plants-container");
export const plantForm = document.getElementById("plant-form");
const plantModal = document.getElementById("plant-modal");
const plantCategory = document.getElementById("plant-category");

const temperature = document.getElementById("temperature");
const weatherIcon = document.getElementById("weather-icon");
const weatherDescription = document.getElementById("weather-description");
const windSpeed = document.getElementById("wind-speed");
const windSpeedDescription = document.getElementById("wind-speed-description");
const precipitation = document.getElementById("precipitation");
const precipitationDescription = document.getElementById(
  "precipitation-description",
);
const humidity = document.getElementById("humidity");
const humidityDescription = document.getElementById("humidity-description");

const defaultCategoryStyle =
  "bg-white text-[#6D7394] border border-[#E5DFF5] rounded-full px-4 py-2 text-sm hover:bg-[#6938D3] hover:text-white";
const activeCategoryStyle =
  "bg-[#6938D3] text-white border border-[#6938D3] rounded-full px-4 py-2 text-sm";
export const paginationContainer = document.getElementById(
  "pagination-container",
);
const weatherStatus = document.createElement("p");

weatherStatus.className = "text-sm";
weatherStatus.setAttribute("aria-live", "polite");

document.getElementById("weather-city").parentElement.append(weatherStatus);

export function setActiveCategory(button) {
  categoryFilters.querySelectorAll("button").forEach((element) => {
    element.className = defaultCategoryStyle;
    element.setAttribute("aria-pressed", "false");
  });
  button.className = activeCategoryStyle;
  button.setAttribute("aria-pressed", "true");
}

export function createCategoryButton(element) {
  const categoryButton = document.createElement("button");
  categoryButton.dataset.category = element;
  categoryButton.innerText = element;
  categoryButton.type = "button";
  categoryButton.className = defaultCategoryStyle;
  categoryButton.setAttribute("aria-pressed", "false");
  categoryFilters.append(categoryButton);
}

export function createPlanteArticle(element) {
  const planteArticle = document.createElement("article");
  planteArticle.className =
    "bg-white rounded-3xl border border-[#EEEBF5] shadow-sm overflow-hidden p-3 flex flex-col gap-4";
  const planteImg = document.createElement(element.image ? "img" : "div");

  if (element.image) {
    planteImg.src = element.image;
    planteImg.alt = element.name;
    planteImg.className = "w-full h-48 object-cover rounded-2xl";
  } else {
    planteImg.className =
      "w-full h-48 bg-[#EDE5FF] rounded-2xl flex items-center justify-center";
    const icon = document.createElement("i");
    icon.className = "fa-solid fa-seedling text-5xl text-[#6938D3]";
    icon.setAttribute("aria-hidden", "true");
    planteImg.append(icon);
  }
  const plantInfo = document.createElement("div");
  plantInfo.className = "flex flex-col gap-4 px-2 pb-2 flex-1";
  const categoryStatusContainer = document.createElement("div");
  categoryStatusContainer.className =
    "flex flex-wrap items-center justify-between gap-2";
  const categoryBadge = document.createElement("span");
  categoryBadge.className =
    "bg-[#EDE5FF] text-[#6938D3] rounded-full px-3 py-1 text-xs";
  categoryBadge.innerText = element.category;
  const stockStatus = document.createElement("span");
  const stockIcon = document.createElement("i");
  stockIcon.className = "fa-solid fa-circle text-[8px]";
  stockIcon.setAttribute("aria-hidden", "true");
  if (element.quantity <= 5) {
    stockStatus.className =
      element.quantity === 0
        ? "text-red-700 text-xs font-medium"
        : "text-orange-700 text-xs font-medium";
    stockStatus.append(
      stockIcon,
      element.quantity === 0 ? " Stock critique - Rupture" : " Stock critique",
    );
  } else {
    stockStatus.className = "text-green-700 text-xs font-medium";
    stockStatus.append(stockIcon, " En stock");
  }
  categoryStatusContainer.append(categoryBadge, stockStatus);
  const plantNames = document.createElement("div");
  const plantName = document.createElement("h3");
  plantName.className = "text-lg font-bold";
  plantName.innerText = element.name;
  const scientificName = document.createElement("p");
  scientificName.className = "text-sm italic text-[#6D7394]";
  scientificName.innerText = element.scientificName;
  plantNames.append(plantName, scientificName);
  const plantCare = document.createElement("div");
  plantCare.className = "flex flex-wrap items-center gap-4 text-sm";
  const exposition = document.createElement("span");
  exposition.className = "flex items-center gap-2 text-[#6D7394]";
  const expositionIcon = document.createElement("i");
  expositionIcon.setAttribute("aria-hidden", "true");
  if (element.exposition === "Plein soleil") {
    expositionIcon.className = "fa-solid fa-sun text-yellow-500";
  } else if (element.exposition === "Mi-ombre") {
    expositionIcon.className = "fa-solid fa-cloud-sun text-orange-400";
  } else if (element.exposition === "Ombre") {
    expositionIcon.className = "fa-solid fa-cloud text-gray-500";
  } else {
    expositionIcon.className = "fa-solid fa-sun text-gray-500";
  }
  exposition.append(expositionIcon, element.exposition);
  const watering = document.createElement("span");
  watering.className = "flex items-center gap-2 text-[#6D7394]";
  const wateringIcon = document.createElement("i");
  wateringIcon.setAttribute("aria-hidden", "true");
  if (element.watering === "Faible") {
    wateringIcon.className = "fa-solid fa-droplet text-blue-300";
  } else if (element.watering === "Modéré") {
    wateringIcon.className = "fa-solid fa-droplet text-blue-500";
  } else if (["Élevé", "Fréquent"].includes(element.watering)) {
    wateringIcon.className = "fa-solid fa-droplet text-blue-700";
  } else {
    wateringIcon.className = "fa-solid fa-droplet text-gray-500";
  }
  watering.append(wateringIcon, element.watering);
  plantCare.append(exposition, watering);
  const priceQuantityContainer = document.createElement("div");
  priceQuantityContainer.className =
    "flex flex-wrap items-center justify-between gap-2 border-t border-[#EEEBF5] pt-4 mt-auto";
  const priceContainer = document.createElement("div");
  const priceLabel = document.createElement("p");
  priceLabel.className = "text-xs text-[#6D7394]";
  priceLabel.innerText = "Prix unitaire";
  const priceValue = document.createElement("p");
  priceValue.className = "text-xl font-bold text-[#6938D3]";
  priceValue.innerText = `${element.price} DH`;
  priceContainer.append(priceLabel, priceValue);
  const quantityContainer = document.createElement("div");
  const quantityLabel = document.createElement("p");
  quantityLabel.className = "text-xs text-[#6D7394]";
  quantityLabel.innerText = "Quantité";
  const quantityValue = document.createElement("p");
  quantityValue.className = "font-bold";
  quantityValue.innerText = `${element.quantity} unités`;
  quantityContainer.append(quantityLabel, quantityValue);
  priceQuantityContainer.append(priceContainer, quantityContainer);
  const actionsContainer = document.createElement("div");
  actionsContainer.className = "flex gap-3";
  const editButton = document.createElement("button");

  editButton.type = "button";
  editButton.className =
    "flex-1 bg-[#EDE5FF] text-[#6938D3] rounded-xl py-3 font-medium hover:bg-[#DDD0FA]";
  editButton.dataset.id = element.id;
  editButton.dataset.action = "edit";
  const editIcon = document.createElement("i");
  editIcon.className = "fa-solid fa-pen";
  editIcon.setAttribute("aria-hidden", "true");
  editButton.append(editIcon, " Modifier");
  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className =
    "bg-red-100 text-red-600 rounded-xl px-4 py-3 hover:bg-red-200";
  deleteButton.ariaLabel = `Supprimer ${element.name}`;
  deleteButton.dataset.id = element.id;
  deleteButton.dataset.action = "delete";
  const deleteIcon = document.createElement("i");
  deleteIcon.className = "fa-solid fa-trash";
  deleteIcon.setAttribute("aria-hidden", "true");
  deleteButton.append(deleteIcon);
  actionsContainer.append(editButton, deleteButton);
  plantInfo.append(
    categoryStatusContainer,
    plantNames,
    plantCare,
    priceQuantityContainer,
    actionsContainer,
  );
  planteArticle.append(planteImg, plantInfo);
  plantsContainer.append(planteArticle);
}

export function openPlantForm() {
  plantModal.classList.remove("hidden");
}

export function closePlantForm() {
  plantModal.classList.add("hidden");
}

export function prepareEditPlant(plant) {
  if (!plant) return;
  plantForm.reset();
  clearFormErrors();
  Object.entries(plant).forEach(([key, value]) => {
    if (plantForm.elements[key]) {
      plantForm.elements[key].value = value;
    }
  });
  openPlantForm();
}

export function setInventoryStatus(status, message) {
  plantsContainer.replaceChildren();
  paginationContainer.replaceChildren();
  const container = document.createElement("p");
  container.className = "col-span-full flex items-center justify-center gap-2 py-12";
  container.setAttribute("role", status === "error" ? "alert" : "status");
  const icon = document.createElement("i");
  icon.setAttribute("aria-hidden", "true");
  icon.className = status === "loading"
    ? "fa-solid fa-spinner animate-spin text-[#6938D3]"
    : "fa-solid fa-circle-exclamation text-red-600";
  container.append(icon, message);
  plantsContainer.append(container);
  document.getElementById("plants-count").innerText = "—";
}

export function renderPlants(plants, totalCount = plants.length) {
  plantsContainer.replaceChildren();
  if (plants.length === 0) {
    createEmptyState();
  } else {
    plants.forEach(createPlanteArticle);
  }
  document.getElementById("plants-count").innerText =
    `${totalCount} références`;
}
function createEmptyState() {
  const container = document.createElement("div");
  container.className =
    "col-span-full flex flex-col items-center justify-center gap-3 py-16 text-center";

  const icon = document.createElement("i");
  icon.className = "fa-solid fa-seedling text-5xl text-[#6938D3]";
  icon.setAttribute("aria-hidden", "true");

  const title = document.createElement("h3");
  title.className = "text-xl font-bold";
  title.textContent = "Aucune plante trouvée";

  const description = document.createElement("p");
  description.className = "text-[#6D7394]";
  description.textContent =
    "Ajoutez une plante ou modifiez vos critères de recherche.";

  container.append(icon, title, description);
  plantsContainer.append(container);
}

export function getPlantFormData() {
  const plant = {
    id: document.getElementById("plant-id").value,
    name: document.getElementById("plant-name").value.trim(),
    scientificName: document.getElementById("scientific-name").value.trim(),
    category: document.getElementById("plant-category").value,
    exposition: document.getElementById("plant-exposition").value,
    watering: document.getElementById("plant-watering").value,
    quantity: document.getElementById("plant-quantity").valueAsNumber,
    price: document.getElementById("plant-price").valueAsNumber,
    image: document.getElementById("plant-image").value.trim(),
  };

  return plant;
}

export function showFieldError(field, message) {
  const input = plantForm.elements[field];
  if (!input) return;
  const errorId = `${input.id}-error`;
  let errorElement = document.getElementById(errorId);
  if (!errorElement) {
    errorElement = document.createElement("p");
    errorElement.id = errorId;
    errorElement.className = "text-red-600 text-xs mt-1";
    errorElement.setAttribute("aria-live", "polite");
    input.parentElement.append(errorElement);
  }
  errorElement.textContent = message || "";
  input.classList.toggle("border-red-500", Boolean(message));
  input.setAttribute("aria-invalid", String(Boolean(message)));
  const descriptions = new Set((input.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean));
  descriptions.add(errorId);
  input.setAttribute("aria-describedby", [...descriptions].join(" "));
}

export function clearFormErrors() {
  Array.from(plantForm.elements).forEach((input) => {
    if (
      input.name &&
      input.id &&
      ["text", "number", "url", "select-one"].includes(input.type)
    ) {
      showFieldError(input.name, null);
    }
  });
}
export function createCategoryOption(category) {
  const categoryOption = document.createElement("option");

  categoryOption.value = category;
  categoryOption.innerText = category;

  plantCategory.append(categoryOption);
}

export function getConditionLabel(conditions, value) {
  let label = conditions[0][1];
  for (const [key, description] of conditions) {
    if (value >= key) {
      label = description;
    } else {
      break;
    }
  }
  return label;
}
export function updateWeatherDashboard(temp, weatherCode, wind, precip, humid) {
  temperature.innerText = `${temp} °C`;
  const condition = weatherConditions[weatherCode] || [
    "Météo inconnue",
    "fa-circle-question",
    "text-gray-400",
  ];
  weatherIcon.className = `fa-solid ${condition[1]} ${condition[2]} text-5xl`;
  weatherDescription.innerText = condition[0];
  windSpeed.innerText = `${wind} km/h`;
  windSpeedDescription.innerText = getConditionLabel(windConditions, wind);
  precipitation.innerText = `${precip} mm`;
  precipitationDescription.innerText = getConditionLabel(
    precipitationConditions,
    precip,
  );
  humidity.innerText = `${humid} %`;
  humidityDescription.innerText = getConditionLabel(humidityConditions, humid);
}

export function setWeatherStatus(status, message = "") {
  weatherStatus.replaceChildren();
  weatherStatus.className = "flex items-center gap-2 text-sm py-3";
  if (status === "success") {
    weatherStatus.className = "text-sm";
    return;
  }
  const icon = document.createElement("i");
  icon.setAttribute("aria-hidden", "true");
  if (status === "loading") {
    icon.className = "fa-solid fa-spinner animate-spin text-[#6938D3]";
  } else {
    icon.className = "fa-solid fa-circle-exclamation text-red-600";

    weatherStatus.classList.add("text-red-600");
    temperature.innerText = "—";
    weatherDescription.innerText = "Météo indisponible";
    weatherIcon.className = "fa-solid fa-circle-question text-gray-400 text-5xl";
    for (const node of [windSpeed, windSpeedDescription, precipitation, precipitationDescription, humidity, humidityDescription]) {
      node.innerText = "—";
    }
    document.getElementById("weather-advice").innerText = "—";
  }
  weatherStatus.append(icon, message);
}

export function createPaginationButtons(totalPages, currentPage) {
  paginationContainer.replaceChildren();

  for (let page = 1; page <= totalPages; page++) {
    const button = document.createElement("button");

    button.type = "button";
    button.innerText = page;
    button.dataset.page = page;

    if (page === currentPage) {
      button.className =
        "bg-[#6938D3] text-white border border-[#6938D3] rounded-xl w-10 h-10";

      button.setAttribute("aria-current", "page");
    } else {
      button.className =
        "bg-white text-[#6D7394] border border-[#E5DFF5] rounded-xl w-10 h-10 hover:bg-[#6938D3] hover:text-white";
    }

    paginationContainer.append(button);
  }
}

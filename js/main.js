import {createCategoryButton,createPlanteArticle,plantsContainer} from "./ui.js";
import { getPlants } from "./plants-api.js";
import { saveToLS, readFromLS,PLANTS_KEY } from "./storage.js";
import { openPlantForm, closePlantForm } from "./ui.js";
import { getPlantFormData } from "./ui.js";
import { validatePlant } from "./validation.js";


const addPlantBtn = document.getElementById("add-plant-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const cancelFormBtn = document.getElementById("cancel-form-btn");
const plantForm = document.getElementById("plant-form");

addPlantBtn.addEventListener("click", openPlantForm);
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
      text: error
    });
    return;
  }
  console.log(newPlant);
});



function createCategory() {
  const plants = readFromLS(PLANTS_KEY);
  const categories = [];
  plants.forEach((element) => {
    const exists = categories.some((c) => {
      return c === element.category;
    });
    if (exists === true) return;
    categories.push(element.category);
  });
  categories.forEach((element) => {
    createCategoryButton(element);
  });
}
function createPlantes() {
  const plants = readFromLS(PLANTS_KEY);
  plantsContainer.innerHTML = "";
  plants.forEach((element) => {
    createPlanteArticle(element);
  });
}


getPlants()
createCategory();
createPlantes();

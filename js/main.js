import {createCategoryButton,createPlanteArticle,plantsContainer} from "./ui.js";
import { getPlants } from "./plants-api.js";
import { saveToLS, readFromLS,PLANTS_KEY } from "./storage.js";
import { openPlantForm, closePlantForm } from "./ui.js";

const addPlantBtn = document.getElementById("add-plant-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const cancelFormBtn = document.getElementById("cancel-form-btn");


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

addPlantBtn.addEventListener("click", openPlantForm);
closeModalBtn.addEventListener("click", closePlantForm);
cancelFormBtn.addEventListener("click", closePlantForm);

getPlants()
createCategory();
createPlantes();

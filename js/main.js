import {
  createCategoryButton,
  createPlanteArticle,
  plantsContainer,
} from "./ui.js";
import { getPlants } from "./plants-api.js";
import { saveToLS, readFromLS,PLANTS_KEY } from "./storage.js";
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

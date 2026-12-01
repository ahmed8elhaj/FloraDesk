import { createCategoryButton } from "./ui.js";
import { getPlants } from "./plants-api.js";

async function createCategory() {
  const plants = await getPlants();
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

createCategory();

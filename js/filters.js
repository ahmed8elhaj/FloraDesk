import { saveToLS, readFromLS, PLANTS_KEY } from "./storage.js";
import { createPlanteArticle } from "./ui.js";
import { plantsContainer } from "./ui.js";

export function searchPlant(searchValue) {
  let plants = readFromLS(PLANTS_KEY);

  let search = plants.filter((item) => {
    return (
      item.name.toLowerCase().includes(searchValue) ||
      item.scientificName.toLowerCase().includes(searchValue)
    );
  });

  plantsContainer.innerHTML = "";

  search.forEach((element) => {
    createPlanteArticle(element);
  });
}


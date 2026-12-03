export function searchPlant(plants, searchValue) {
  let search = plants.filter((item) => {
    return (
      item.name.toLowerCase().includes(searchValue) ||
      item.scientificName.toLowerCase().includes(searchValue)
    );
  });
  return search;
}

export function filtreByCategory(plants, category) {
  if (category === "all") {
    return plants;
  }

  return plants.filter((item) => {
    return item.category === category;
  });
}

export function sortPlants(plants, value) {
  switch (value) {
    case "name-asc":
      plants.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-desc":
      plants.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "price-asc":
      plants.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      plants.sort((a, b) => b.price - a.price);
      break;
    case "quantity-asc":
      plants.sort((a, b) => a.quantity - b.quantity);
      break;
    case "quantity-desc":
      plants.sort((a, b) => b.quantity - a.quantity);
      break;
    default:
      break;
  }
  return plants;
}

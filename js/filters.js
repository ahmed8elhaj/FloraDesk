export function searchPlant(plants, searchValue) {
  return plants.filter((item) => {
    return (
      item.name.toLowerCase().includes(searchValue) ||
      item.scientificName.toLowerCase().includes(searchValue)
    );
  });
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
  const sortedPlants = [...plants];
  switch (value) {
    case "name-asc":
      sortedPlants.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-desc":
      sortedPlants.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "price-asc":
      sortedPlants.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sortedPlants.sort((a, b) => b.price - a.price);
      break;
    case "quantity-asc":
      sortedPlants.sort((a, b) => a.quantity - b.quantity);
      break;
    case "quantity-desc":
      sortedPlants.sort((a, b) => b.quantity - a.quantity);
      break;
    default:
      break;
  }
  return sortedPlants;
}

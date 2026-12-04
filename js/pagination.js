export function getTotalPages(plants, plantsPerPage) {
  return Math.ceil(plants.length / plantsPerPage);
}

export function paginatePlants(plants, currentPage, plantsPerPage) {
  const startIndex = (currentPage - 1) * plantsPerPage;
  const endIndex = startIndex + plantsPerPage;

  return plants.slice(startIndex, endIndex);
}

export async function getPlants() {
  const response = await fetch("./data/plants.json");

  if (!response.ok) {
    throw new Error("Unable to load Plants: " + response.status);
  }
  const data = await response.json();

  return data.plants;
}


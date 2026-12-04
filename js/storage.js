export const PLANTS_KEY = "plants";

export function readFromLS(key) {
  const raw = localStorage.getItem(key);
  if (raw === null) return [];
  const data = JSON.parse(raw);
  if (!Array.isArray(data)) throw new Error("Inventaire local invalide.");
  return data;
}

export function saveToLS(key, object) {
  localStorage.setItem(key, JSON.stringify(object));
}

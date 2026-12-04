export function validateField(field, value) {
  const nameRegex = /^[\p{L}][\p{L} '-]{1,59}$/u;
  const scientificNameRegex = /^[\p{L}][\p{L} .'-]{1,99}$/u;
  const imageRegex = /^https?:\/\/\S+$/i;
  const localImageRegex =
    /^(?:\.\/)?assets\/images\/[\w.-]+\.(?:jpg|jpeg|png|webp|svg|gif)$/i;
  switch (field) {
    case "name":
      if (!nameRegex.test(value.trim())) {
        return "Le nom de la plante est invalide.";
      }
      break;
    case "scientificName":
      if (!scientificNameRegex.test(value.trim())) {
        return "Le nom scientifique est invalide.";
      }
      break;
    case "category":
    case "exposition":
    case "watering":
      if (!value) {
        return "Veuillez sélectionner une option.";
      }
      break;
    case "quantity":
      if (!Number.isInteger(value) || value < 0) {
        return "La quantité doit être un entier positif ou nul.";
      }
      break;
    case "price":
      if (!Number.isFinite(value) || value <= 0) {
        return "Le prix doit être supérieur à zéro.";
      }
      break;
    case "image":
      value = value.trim();
      if (!value) return null;
      if (localImageRegex.test(value)) return null;
      if (!imageRegex.test(value)) {
        return "L'URL de l'image est invalide.";
      }
      try {
        new URL(value);
      } catch {
        return "L'URL de l'image est invalide.";
      }
      break;
  }
  return null;
}

export function validatePlant(plant) {
  const errors = {};
  Object.entries(plant).forEach(([field, value]) => {
    const error = validateField(field, value);

    if (error) {
      errors[field] = error;
    }
  });
  return errors;
}

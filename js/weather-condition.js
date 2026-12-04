export const weatherConditions = {
  0: ["Ensoleillé", "fa-sun", "text-yellow-500"],
  1: ["Principalement dégagé", "fa-cloud-sun", "text-yellow-400"],
  2: ["Partiellement nuageux", "fa-cloud-sun", "text-orange-400"],
  3: ["Couvert", "fa-cloud", "text-gray-500"],
  45: ["Brouillard", "fa-smog", "text-gray-400"],
  48: ["Brouillard", "fa-smog", "text-gray-400"],
  51: ["Bruine", "fa-cloud-rain", "text-blue-400"],
  53: ["Bruine", "fa-cloud-rain", "text-blue-400"],
  55: ["Bruine", "fa-cloud-rain", "text-blue-400"],
  56: ["Bruine verglaçante", "fa-cloud-rain", "text-sky-400"],
  57: ["Bruine verglaçante", "fa-cloud-rain", "text-sky-400"],
  61: ["Pluie légère", "fa-cloud-rain", "text-blue-400"],
  63: ["Pluie modérée", "fa-cloud-rain", "text-blue-500"],
  65: ["Pluie forte", "fa-cloud-showers-heavy", "text-blue-700"],
  66: ["Pluie verglaçante", "fa-cloud-rain", "text-sky-500"],
  67: ["Pluie verglaçante", "fa-cloud-rain", "text-sky-500"],
  71: ["Chute de neige", "fa-snowflake", "text-sky-300"],
  73: ["Chute de neige", "fa-snowflake", "text-sky-300"],
  75: ["Chute de neige", "fa-snowflake", "text-sky-300"],
  77: ["Grains de neige", "fa-snowflake", "text-sky-300"],
  80: ["Averses de pluie", "fa-cloud-showers-heavy", "text-blue-600"],
  81: ["Averses de pluie", "fa-cloud-showers-heavy", "text-blue-600"],
  82: ["Averses de pluie", "fa-cloud-showers-heavy", "text-blue-600"],
  85: ["Averses de neige", "fa-snowflake", "text-sky-400"],
  86: ["Averses de neige", "fa-snowflake", "text-sky-400"],
  95: ["Orage", "fa-cloud-bolt", "text-purple-600"],
  96: ["Orage avec grêle", "fa-cloud-bolt", "text-purple-700"],
  99: ["Orage avec grêle", "fa-cloud-bolt", "text-purple-700"],
};

export const windConditions = [
  [0, "Calme"],
  [1, "Très légère brise"],
  [6, "Légère brise"],
  [12, "Petite brise"],
  [20, "Jolie brise"],
  [29, "Bonne brise"],
  [39, "Vent frais"],
  [50, "Grand frais"],
  [62, "Coup de vent"],
  [75, "Fort coup de vent"],
  [89, "Tempête"],
  [103, "Violente tempête"],
  [118, "Ouragan"],
];

export const precipitationConditions = [
  [0, "Aucune précipitation"],
  [0.1, "Très faibles précipitations"],
  [0.5, "Faibles précipitations"],
  [2, "Précipitations modérées"],
  [5, "Fortes précipitations"],
  [10, "Très fortes précipitations"],
];

export const humidityConditions = [
  [0, "Très faible"],
  [30, "Faible"],
  [40, "Modérée"],
  [60, "Élevée"],
  [80, "Très élevée"],
  [100, "Saturation"],
];

export const agriculturalAdvice = {
  frost: "Protégez les plantes contre le gel.",
  rain: "Réduisez l'arrosage extérieur si nécessaire.",
  heat: "Surveillez l'hydratation des plantes.",
  wind: "Protégez les plantes fragiles du vent.",
  normal: "Maintenez un arrosage adapté aux plantes.",
};

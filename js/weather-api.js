export async function getGeocoding(city) {
  const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city.split(",")[0].trim())}&countryCode=MA&count=1&language=en&format=json`);

  if (!response.ok) {
    throw new Error("Unable to load city: " + response.status);
  }
  const data = await response.json();
  return data;
}

export async function getWeather(latitude, longitude) {
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&timezone=Africa%2FCasablanca`);

  if (!response.ok) {
    throw new Error("Unable to load weather: " + response.status);
  }
  const data = await response.json();
  return data;
}

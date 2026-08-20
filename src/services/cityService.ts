import type { City } from "../types/City";

const API_URL = "http://localhost:3002/cities";

export async function getCities(): Promise<City[]> {
  const response = await fetch(API_URL);
  const data = await response.json();
  return data;
}

export async function addCity(cityName: string) {
  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      city_name: cityName,
    }),
  });
}

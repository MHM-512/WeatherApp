export default async function GeocodingApi(city) {

    const URL =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const response = await fetch(URL);

    if (!response.ok) {
        throw new Error("Failed to find city");
    }

    const data = await response.json();

    return data;
}
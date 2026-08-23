import { useState } from "react";

export default async function WeatherApi(latitude, longitude) {
    
    const URL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=auto`;


    // const [coordinates , setCoordinates] = useState();

    const response = await fetch(URL);

    if (!response.ok) {
        throw new Error("Failed to fetch weather data");
    }

    const data = await response.json();

    return data;
}


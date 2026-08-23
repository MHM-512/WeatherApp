import { useState, useEffect } from "react"
import SearchBar from "./SeatchBar"
import Nav from "./Nav"
import WeatherCard from "./WeatherCard"
import Weatherday from "./WeatherDays"
// import WeekStack from "./weekStak"
import WeatherApi from "../servises/weatherApi";
import GeocodingApi from "../servises/geocodingApi"

export default function WeatherApp() {

    const [weatherData, setWeatherData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')


    

    useEffect(() => {
        WeatherApi(38.8951, -77.0364).then((data) => {
            setWeatherData(data);
        })
    }, [])


    if (!weatherData) {
        return <p>Loading...</p>;
    }
    const getCityName = () => {
        if (!weatherData.timezone) return "Unknown";
        const parts = weatherData.timezone.split('/');
        return parts[1] ? parts[1].replace('_', ' ') : parts[0];
    };

    const gettemp = () => {
        const parts = weatherData.current.temperature_2m;
        if (parts) return parts;
    };
    const getHumidity = () => {
        const parts = weatherData.current.relative_humidity_2m;
        if (parts) return parts;
    };
    const getWind = () => {
        const parts = weatherData.current.wind_speed_10m;
        if (parts) return parts;
    };


    return (
        <div>

            <Nav />
            <SearchBar />
            {/* <SearchBar onSearch={searchCity} /> */}
            <div className='boxs '>
                <div className='days'>ToDay :</div>
                <div className="Temperature box">
                    <div className='boxHandler'>
                        <p>country: </p>
                        <span> {getCityName()}</span>
                    </div>
                </div>
                <div className="Temperature box">
                    <div className='boxHandler'>
                        <p>Temperature: </p>
                        <span> {gettemp()}°C</span>
                    </div>
                </div>
                <div className="Humidity box">
                    <div className='boxHandler'>
                        <p>Humidity: </p>
                        <span> {getHumidity()}%</span>
                    </div>
                </div>
                <div className="Wind-speed box">
                    <div className='boxHandler'>
                        <p>Wind speed: </p>
                        <span> {getWind()}km</span>
                    </div>
                </div>
            </div>

            <WeatherCard />
            <Weatherday />

        </div>
    )
}
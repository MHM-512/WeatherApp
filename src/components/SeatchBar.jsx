import { useState } from "react"
import GeocodingApi from "../servises/geocodingApi";
import WeatherApi from "../servises/weatherApi";

export default function SearchBar() {
    const [inputValue, setinputValue] = useState('')
    const [text, setText] = useState('')

    const clickHandler = async () => {
        const data = await GeocodingApi(inputValue)
        console.log('data geocooding:', data);

        const latitude = data.results.latitude;
        const longitude = data.results.longitude;
        const test = data.generationtime_ms ;
        const test2 = data.results;
        console.log(test);
        console.log(test2);
        
        

        console.log(latitude);
        console.log(longitude);


        // WeatherApi(data)
    }

    return (
        <div className="sectionHandler">
            <div className="section">
                <p className='enterYourCity'>Enter your city</p>

                <input
                    className='inputcity'
                    type="text"
                    onChange={(e) => setinputValue(e.target.value)}
                    value={inputValue}
                    placeholder='Enter city'
                />
                <button className='enterYourCityBTN' onClick={clickHandler}>
                    Search
                </button>
                <p className='buttonSubSearch'>

                    {text}
                </p>
            </div>
        </div>
    )
}
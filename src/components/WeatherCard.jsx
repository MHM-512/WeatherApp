



export default function WeatherCard() { 
    
  

    return (
        // <h1>{weatherData.timezone}</h1>

        <div className="wrapeer ">
            <div className="boxstate">
                <div className=" itemState">
                    <div className='stateItem'>
                        <p className='fontStat'>00</p>
                        {/* current.time */}
                        {/* current[0] */}
                        {/* timezone */}
                        <span> ☀️</span>
                        <span> 35C</span>
                    </div>
                </div>

            </div>
            <div className='mor-box'>
                <p className="mor-btn">Mor...</p>
            </div>
        </div>



        // <div className="wrapeer">
        // //     <div className="boxstate">
        // //         {hourlyWeather.map((hour) => (

        //             <div className="itemState" key={hour.time}>

        //                 <div className="stateItem">

        //                     <p className="fontStat">
        //                         {hour.time.slice(11, 16)}
        //                     </p>

        //                     <span>
        //                         {hour.temperature}°C
        //                     </span>

        //                     <span>
        //                         {hour.humidity}%
        //                     </span>

        //                     <span>
        //                         {hour.wind} km/h
        //                     </span>

        //                 </div>

        //             </div>

        //         ))}

        //     </div>

        //     <div className="mor-box">
        //         <p className="mor-btn">Mor...</p>
        //     </div>

        // </div>
    )
}
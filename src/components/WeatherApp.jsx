import { useState } from "react"
// import WeekStack from "./weekStak"

export default function WeatherApp() {
    const [inputValue, setinputValue] = useState('')
    const [text, setText] = useState('')

    const clickHandler = () => {
        setText(inputValue)
        setinputValue('')
    }
    return (
        <div>
            {/* nav Bar  */}
            <div className='navdiv' >
                <nav className='navBar'>
                    {/* links nav Bar */}
                    <div className='navText'>
                        <p
                            className='BTNBar '>
                            SELECT INDUSTRY
                        </p>
                    </div>
                    <button
                        className='BTNBar'
                        onClick={clickHandler}>
                        Athietics
                    </button>
                    <button
                        className='BTNBar'
                        onClick={clickHandler}>
                        Construction
                    </button>
                    <button
                        className='BTNBar'
                        onClick={clickHandler}>
                        Parks Districts
                    </button>
                    <button
                        className='BTNBar'
                        onClick={clickHandler}>
                        Mor
                    </button>
                    <button
                        className='BTNBar'
                        onClick={clickHandler}>
                        Search
                    </button>
                    <button
                        className='BTNBar TryFree'
                        onClick={clickHandler}>
                        Try Free
                    </button>

                </nav>

            </div>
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
            <div className='boxs Hiden'>
                <div className='days'>ToDay :</div>
                <div className="Temperature box">
                    <div className='boxHandler'>
                        <p>Temperature: </p>
                        <span> 36C</span>
                    </div>
                </div>
                <div className="Humidity box">
                    <div className='boxHandler'>
                        <p>Humidity: </p>
                        <span> 25%</span>
                    </div>
                </div>
                <div className="Wind-speed box">
                    <div className='boxHandler'>
                        <p>Wind speed: </p>
                        <span> 6 km</span>
                    </div>
                </div>
            </div>

            <div className="wrapeer Hiden">
                <div className="boxstate">
                    <div className=" itemState">
                        <div className='stateItem'>
                            <p className='fontStat'>11:00 </p>
                            <span> icon</span>
                            <span> 35C</span>
                        </div>
                    </div>
                    <div className=" itemState">
                        <div className='stateItem'>
                            <p className='fontStat'>12:00: </p>
                            <span> icon</span>
                            <span> 35C</span>
                        </div>
                    </div>
                    <div className=" itemState">
                        <div className='stateItem'>
                            <p className='fontStat'>13:00: </p>
                            <span> icon</span>
                            <span> 35C</span>
                        </div>
                    </div>
                    <div className=" itemState">
                        <div className='stateItem'>
                            <p className='fontStat'>14:00: </p>
                            <span> icon</span>
                            <span> 35C</span>
                        </div>
                    </div>
                    <div className=" itemState">
                        <div className='stateItem'>
                            <p className='fontStat'>15:00: </p>
                            <span> icon</span>
                            <span> 35C</span>
                        </div>
                    </div>
                    <div className=" itemState">
                        <div className='stateItem'>
                            <p className='fontStat'>16:00: </p>
                            <span> icon</span>
                            <span> 35C</span>
                        </div>
                    </div>
                    <div className=" itemState">
                        <div className='stateItem'>
                            <p className='fontStat'>17:00: </p>
                            <span>icon</span>
                            <span> 35C</span>
                        </div>
                    </div>
                    <div className=" itemState">
                        <div className='stateItem'>
                            <p className='fontStat'>18:00: </p>
                            <span>icon</span>
                            <span> 35C</span>
                        </div>

                    </div>
                    <div className=" itemState">
                        <div className='stateItem'>
                            <p className='fontStat'>19:00: </p>
                            <span>icon</span>
                            <span> 35C</span>
                        </div>

                    </div>
                </div>
                <div children='mor-box'>
                    <p className="mor-btn">Mor...</p>
                </div>
            </div>

            <div className="Day_box Hiden">

                <div className="Day_nav">
                    <span>Day:</span>
                    <span>icons:</span>
                    <span>min:</span>
                    <span>max:</span>
                </div>

                <div className="Day_Item">
                    <span className="Day_text">sunday</span>
                    <span>icon</span>
                    <span>20C</span>
                    <span>40C</span>
                </div>
                <div className="Day_Item">
                    <span className="Day_text">sunday</span>
                    <span>icon</span>
                    <span>20C</span>
                    <span>40C</span>
                </div>

            </div>


            {/* <WeekStack /> */}
        </div>
    )
}
import { useState } from "react"

export default function SearchBar() {
    const [inputValue, setinputValue] = useState('')
    const [text, setText] = useState('')
    const clickHandler = () => {
        setText(inputValue)
        setinputValue('')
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
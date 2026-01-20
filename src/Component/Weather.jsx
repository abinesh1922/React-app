import React, { Fragment, useState } from 'react'

export const Weather = () => {
    const [city, setCity] = useState('');

    const handleChange = (e) => {
        console.log(e);
        setCity(e.target.value);
    }

    return (
        <Fragment>
            <form className='weather'>
                <h1>Weather App</h1>

                <div className="form_group">
                    <label htmlFor="city">Enter City Name:</label>
                    <input type="text" id="city" onChange={(e) => handleChange(e)} />
                </div>

                <input type="submit" value="Check" onClick={(e) => {
                    e.preventDefault();
                    console.log(city);
                }} />

            </form>
        </Fragment>
    );
};
export default Weather;

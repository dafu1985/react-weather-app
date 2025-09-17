// import {useState} from "react";

const Form = (props) => {
    // const [city, setCity] = useState("")

    // const GetWeather = (event) => {
    //     event.preventDefault()
    //     fetch("https://api.weatherapi.com/v1/current.json?key=dc4db2d87e52456b9f820527240608&q=London&aqi=no")
    //     .then( res => res.json())
    //     .then(data => console.log(data))
    // }

    return (
        <form onSubmit={props.getWeather}>
            <input  type="text" 
            name="city" 
            placeholder="都市名" 
            onChange = {event => props.setCity(event.target.value)} value={props.city} />

            <button type="submit">
                Get Weather
                </button>
        </form>
        
    )

}

export default Form;

// https://api.weatherapi.com/v1/current.json?key=dc4db2d87e52456b9f820527240608&q=London&aqi=no
import { useState } from "react"


export const WheatherApp = () => {

    const urlBase = 'https://api.openweathermap.org/data/2.5/weather' //url base sin complemento                                                               
    const API_KEY = '73b6a94a8c60d637a1eb7402e6154631'  //Api key 
    const difKelvin = 273.15

    const [ciudad, setCiudad] = useState('') //set del input

    const [dataClima, setDataClima] = useState(null)  //set del fetch


    const handleCambioCiudad = (e) => { //captura lo escrito, en la propiedad target.value
        setCiudad(e.target.value)      //se setea con setCiudad, y a vez se asigna a ciudad, para mostrarlo en value

    }

    const handleSubmit = (e) => {
        e.preventDefault()       //Prevenimos la carga de la pagina al submit
        if (ciudad.length > 0) fetchClima() //si el campo clima es > 0, se llamara al fetch
    }

    const fetchClima = async () => {  //llamado de la API 
        try {
            const response = await fetch(`${urlBase}?q=${ciudad}&appid=${API_KEY} `)//se concatena para completar la url
            //https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}
            const data = await response.json() //se convierte a json, 
            setDataClima(data)                 //se asigna a SetDataClima
        }
        catch (error) {
            console.error('Ocurrio el siguiente error:', error)
        }
    }


    return (
        <div className="container">
            <h1>Aplicacion de Clima</h1>
            <form onSubmit={handleSubmit}>
                <input type="text"
                    value={ciudad}
                    onChange={handleCambioCiudad} />
                <button type="submit">Buscar</button>
            </form>
            {
                dataClima && (   //Si dataClima es true, ahce lo siguiente 
                    <div>
                        <h2>{dataClima.name}</h2>     
                        <p>Temperatura:{parseInt(dataClima?.main?.temp - difKelvin)}°C</p>
                        <p>Condicion Meteorologica:{dataClima.weather[0].description}</p>
                        <img src={`https://openweathermap.org/img/wn/${dataClima.weather[0].icon}@2x.png`}  />
                    </div>
                                                   //Se setea cada dato con el resultado de la api
                )
            }



        </div>
    )
}

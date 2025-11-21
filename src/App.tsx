import { useEffect, useState } from 'react'
import { APIkey } from './config.js'
import { cardinalFromDegree, CardinalSubset } from 'cardinal-direction'

function App() {
  interface Location {
    Lat: number,
    Lon: number
  }
  interface WeatherDataType {
    main: {
      temp: number,
      feels_like: number,
      // temp_max: number,
      // temp_min: number,
      // pressure: number,
      // humidity: number

    },
    weather: Array<{
      description: string
    }>
    wind: {
      speed: number,
      deg: number,
      gust: number}
  }
  const [weatherData, setWeatherData] = useState<WeatherDataType>()

  const getWeatherData = (loc: Location) => {
    fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${loc.Lat}&lon=${loc.Lon}&appid=${APIkey}&units=metric`)
      .then(response => response.json())
      .then(data => {
        setWeatherData(data)
      })
    }
    useEffect(() => {
      getWeatherData({ Lat: 13, Lon: -59 })
    }, [])

    return (
      <>
        {weatherData ?
          <div className=" flex flex-col items-center bg-stone-400 h-screen w-screen justify-center gap-8">
            <div className='bg-stone-400  p-10 rounded-full'>
            <p className="text-6xl "> BIM Weather App</p>
            <div>
              <p className ="text-2xl">Conditions:{weatherData.weather[0].description}</p>
              <p className="text-2xl">Temperature: {weatherData.main.temp} &deg;C</p>
              <p className="text-2xl">Feeling: {weatherData.main.feels_like} &deg;C</p>
              <p className="text-2xl">Wind Speed is {weatherData.wind.speed} m/s with gust up to {weatherData.wind.gust} &deg;C moving {cardinalFromDegree(weatherData.wind.deg, CardinalSubset.Intercardinal)} direction </p>
              {/* <p className="text-2xl">Maximum: {weatherData.main.temp_max} &deg;C</p> */}
            </div>
            </div>
          </div>
          :
          <div className="flex items-center justify-center h-screen w-screen">
            <p className='text-6xl'>Loading...</p>
          </div>
        }

      </>
    )
}

export default App


import React, { useEffect,useState,useContext } from "react";
import Navbar from "./component/Weather/Navbar";
import SearchBar from "./component/Weather/SearchBar";
import WeatherCart from "./component/Weather/WeatherCart";
import { ThemeContext } from "./component/Weather/ThemeContext";


const App = () => {
  const {theme} = useContext(ThemeContext)
  let api =
    "https://api.openweathermap.org/data/2.5/weather?appid=0282843047ef09a9ed4427043c9c9b32&units=mwtric";

    const [weather, setWeather] = useState(" ");
    const [city, setCity] = useState("Buldana");

    useEffect(()=>{
      const featchWeather = async()=>{
        try {
          let res = await fetch(`${api}&q=${city}`);
          let data = await res.json();
          let x = data.main.temp
          setWeather(x)
        } catch (error) {
         
          error
        }
      }
      featchWeather()
    },[city])

  
  return (
    <div>
      <Navbar/>
      <SearchBar setCity={setCity} />
      <WeatherCart city={city} weather={weather}/>
    </div>
  );
}

export default App

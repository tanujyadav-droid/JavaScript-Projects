document.addEventListener("DOMContentLoaded", () => {
    const city_input = document.getElementById("City_input");
    const Get_weather_button = document.getElementById("Get_weather_button");
    const weather_info = document.getElementById("weather_info");
    const City_name = document.getElementById("City_name");
    const temperature_display = document.getElementById("temperature");
    const description_display = document.getElementById("description");
    const Error_message = document.getElementById("Error_message");
    const Weather_icon = document.getElementById("Weather_icon");
    const Extra_info = document.getElementById("Extra_info");
    const Feels_like = document.getElementById("Feels_like");
    const Humidity = document.getElementById("Humidity");
    const Wind = document.getElementById("Wind");

    const API_KEY = "6d1b3cb20846c9945ec1fe0f1d0238a7";

    Get_weather_button.addEventListener("click", async() => {
        if(city_input.value.trim() == "") return;

        try {
            const WeatherData = await fetchWeatherData(city_input.value.trim());
            DisplayWeatherData(WeatherData);
        } catch (error) {
            throw new Error(error);
        }

        city_input.value = "";
    })

    async function fetchWeatherData(city){
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
        let response = await fetch(url);
        
        if(!response.ok){
            return DisplayError()
        }

        const data = await response.json();

        return data;

    }

    function DisplayWeatherData(Data){
        const {name, main, weather, wind} =  Data;
        const iconurl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;
        City_name.textContent = name;
        temperature_display.textContent = `${main.temp}°C`;
        description_display.textContent = `${weather[0].description}`;
        Feels_like.innerHTML = `<pre>Feels like: ${main.feels_like}</pre>`;
        Humidity.innerHTML =  `<pre>Humidity: ${main.humidity}</pre>`;
        Wind.innerHTML =  `<pre>wind: ${wind.speed} m/s</pre>`;
        Weather_icon.src = iconurl;

        weather_info.classList.remove("hidden");
        Extra_info.classList.remove("hidden");
        Error_message.classList.add("hidden");
    }

    function DisplayError(){
        weather_info.classList.add("hidden");
        Extra_info.classList.add("hidden");
        Error_message.classList.remove("hidden");
    }
});

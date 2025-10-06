document.addEventListener("DOMContentLoaded", () => {
    const cityinput = document.getElementById("city-input");
    const getweather = document.getElementById("get-weather");
    const weatherinfo = document.getElementById("weather-info");
    const cityname = document.getElementById("city-name");
    const temperature = document.getElementById("temperature");
    const description = document.getElementById("description");
    const errormessage = document.getElementById("error-message");

    const API_KEY = "8e7b2bdd7c3db32932ac013a3eb1e4e9";

    getweather.addEventListener("click", async () => {
        const city = cityinput.value.trim();

        if (!city) {
            showerror("Please enter a city name.");
            return;
        }

        try {
            const weatherdata = await fetchweatherdata(city);
            displayweatherdata(weatherdata);
        } catch (error) {
            showerror(error.message);
        }
    });

    async function fetchweatherdata(city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        try {
            const response = await fetch(url);
            console.log("RESPONSE", response);

            if (!response.ok) {
                throw new Error("City not found");
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error("Fetch error:", error);
            throw error;
        }
    }

    function displayweatherdata(data) {
        const { name, main, weather } = data;
        cityname.textContent = name;
        temperature.textContent = `${main.temp} °C`;
        description.textContent = weather[0].description;

        errormessage.classList.add("hidden");
        weatherinfo.classList.remove("hidden");
    }

    function showerror(message = "Could not fetch weather data. Please try again.") {
        errormessage.textContent = message;
        weatherinfo.classList.add("hidden");
        errormessage.classList.remove("hidden");
    }
});

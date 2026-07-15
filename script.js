const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function getWeater() {
    const city = searchBox.value;
    const apiKey = "32d858d4c04451c8f41e721e4e6b8527";

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );
        const data = await response.json();

        if (data.cod === 404 || data.cod === "404") {
            alert("City not found");
            return;
        }

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = data.main.temp + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

        const condition = data.weather[0].main.toLowerCase();

        if (condition === "clouds") {
            weatherIcon.src = "images/cloud.png";
        }
        else if (condition === "clear") {
            weatherIcon.src = "images/clear.png";
        }
        else if (condition === "rain") {
            weatherIcon.src = "images/rain.png";
        }
        else if (condition === "drizzle") {
            weatherIcon.src = "images/drizzle.png";
        }
        else if (condition === "mist") {
            weatherIcon.src = "images/mist.png";
        }
        else {
            weatherIcon.src = "images/default.png";
        }

        document.querySelector(".weather").style.display = "block";

    } catch (error) {
        console.error(error);
        alert("Something went wrong, please try again");
    }
}

searchBtn.addEventListener("click", getWeater);

searchBox.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        getWeater();
    }
});
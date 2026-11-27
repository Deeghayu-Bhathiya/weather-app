const apiKey = "789cec02ae05ae84c1072517934c374a";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon")

async function checkWeather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
  if (response.status == 404) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display="none";
  } else {
    var data = await response.json();
    console.log(data);
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";
    if (data.weather[0].main.toLowerCase() == "clouds") {
      weatherIcon.src = "asset/img/clouds-and-sun.png";
    } else if (data.weather[0].main.toLowerCase() == "clear") {
      weatherIcon.src = "asset/img/clear.png";
    } else if (data.weather[0].main.toLowerCase() == "rain") {
      weatherIcon.src = "asset/img/heavy-rain.png";
    } else if (data.weather[0].main.toLowerCase() == "drizzle") {
      weatherIcon.src = "asset/img/drizzle.png";
    } else if (data.weather[0].main.toLowerCase() == "mist") {
      weatherIcon.src = "asset/img/smog (1).png";
    }
    document.querySelector(".error").style.display = "none";
    document.querySelector(".weather").style.display="block";
    
  }
  }

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});

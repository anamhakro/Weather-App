const apiKey = "7c926520a8a7c65ffecdc1751c82a12a";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=bangalore";

const humidity = document.querySelector(".humidity")

async function checkWeather() {
    const response = await fetch(apiUrl + `&appid=${apiKey}`);
    var data = await response.json(); //this data give the information about weather. 
    console.log(data);
    
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = data.main.temp + "°C";
    humidity.innerHTML = data.main.humidity + "%";
    console.log(humidity)
    // document.querySelector(".windy").innerHTML = data.wind.speed;
}

checkWeather();

const weatherform = document.querySelector('.weatherForm')
const cityInput = document.querySelector('.cityInput')
const card = document.querySelector('.card')
const apiKey = 'a9b6ca2d2deab961a49fe34acdd6afc4'

weatherform.addEventListener('submit',async (event)=>{
    event.preventDefault()

    const city = cityInput.value

    if (city){
        try{
            const weatherData = await getWeatherData(city)
            displayWeatherInfo(weatherData)
        }
        catch(err){
            console.log(err);
            displayError(err)
        }
    }else{
        displayError("Please enter a city")
    }
})


async function getWeatherData(cityName) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}`

    const response = await fetch(apiUrl)
    console.log(response.ok)
    if(!response.ok){
        throw new Error("Could not fetch weather data")
        
    }

    return await response.json()

}

async function displayWeatherInfo(data) {
    const {name: city,
            main:{temp,humidity},
            weather: [{description,id}]} = data

    card.textContent = ""
    card.style.display = "flex"

    const cityDisplay = document.createElement("h1")
    const tempDisplay = document.createElement("p")
    const humidityDisplay = document.createElement("p")
    const descDisplay = document.createElement("p")
    const weatherEmoji = document.createElement("p")

    cityDisplay.textContent = city;
    tempDisplay.textContent = `${(temp-273.15).toFixed(1)}°C`;
    humidityDisplay.textContent = `Humidity ${humidity}`;
    descDisplay.textContent = description
    weatherEmoji.textContent = getWeatherEmoji(id)

    cityDisplay.classList.add("cityDisplay")
    tempDisplay.classList.add("tempDisplay")
    humidityDisplay.classList.add("humidityDisplay")
    descDisplay.classList.add('descDisplay')
    weatherEmoji.classList.add('weatherEmoji')

    card.appendChild(cityDisplay)
    card.appendChild(tempDisplay)
    card.appendChild(humidityDisplay)
    card.appendChild(descDisplay)
    card.appendChild(weatherEmoji)

}

function getWeatherEmoji(weatherId) {
    switch(true){
        case (weatherId >= 200 && weatherId < 300):
            return "⛈️"
        case (weatherId >= 300 && weatherId < 400):
            return "🌦️"
        case (weatherId >= 500 && weatherId < 600):
            return "🌧️"
        case (weatherId >= 600 && weatherId < 700):
            return "❄️"
        case (weatherId >= 700 && weatherId < 800):
            return "🌫️"
        case (weatherId === 800):
            return "☀️"
        case (weatherId >= 801 && weatherId < 810):
            return "☁️"
        default:
            return "❓"
    }
}

async function displayError(errorMessage) {
    const errorDisplay = document.createElement("p")
    errorDisplay.textContent = errorMessage
    errorDisplay.classList.add("errorDisplay")

    card.textContent = ""
    card.style.display = "flex"
    card.appendChild(errorDisplay)
}

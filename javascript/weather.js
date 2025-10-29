const weatherOutput = document.getElementById("weather-output");
const cityInput = document.getElementById("weather-city-input");

let lat = 0;
let lon = 0;

async function getCityByCoordinates(city) {
  try {
    const response = await fetch("https://geocode.maps.co/search?q=" + city);
    const data = await response.json();

    if (!data.length) {
      console.log("No results found");
      return;
    }

    lat = data[0].lat;
    lon = data[0].lon;
    const display_name = data[0].display_name;
    console.log(`Latitude: ${lat}, Longitude: ${lon}`);
    console.log(`Full location: ${display_name}`);
  } catch (error) {
    console.error("Error fetching geocode:", error);
  }
}

async function getWeather() {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&temperature_unit=fahrenheit`
    );
    const data = await response.json();
    console.log(data);
    const temperature = data.current_weather.temperature;

    weatherOutput.innerHTML = "";

    weatherOutput.innerHTML = `The current temperature in
        ${cityInput.value} 
        is 
        ${temperature}
        Fahrenheit`;
    console.log("the current temperature is " + temperature);
  } catch (error) {
    console.error("Error fetching weather: " + error);
    weatherOutput.innerHTML = "Could not retrieve weather data.";
  }
}

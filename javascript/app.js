const dogOutput = document.getElementById("dog-output");
const catOutput = document.getElementById("cat-output");
const weatherOutput = document.getElementById("weather-output");
// const currencyOutput = document.getElementById("currency-output");
// const movieOutput = document.getElementById("movie-output");
// const githubOutput = document.getElementById("github-output");
// const jokeOutput = document.getElementById("joke-output");
// const publicapiOutput = document.getElementById("publicapi-output");

let lat = 0;
let lon = 0;

async function getDogImage() {
  // Fetch data from the Dog API

  const response = await fetch("https://dog.ceo/api/breeds/image/random");
  console.log(response);
  const data = await response.json();

  // Clear previous image
  dogOutput.innerHTML = "";

  // Create an image element and set its source
  const img = document.createElement("img");
  img.src = data.message;

  console.log(data);

  // Append the image to the container
  dogOutput.appendChild(img);
}

async function getCatImage() {
  // Fetch data from the Dog API

  const response = await fetch("https://api.thecatapi.com/v1/images/search");
  console.log(response);
  const data = await response.json();

  // Clear previous image
  catOutput.innerHTML = "";

  // Create an image element and set its source
  const img = document.createElement("img");
  img.src = data[0].url;
  console.log(data);

  // Append the image to the container
  catOutput.appendChild(img);
}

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
  console.log(lat);
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&temperature_unit=fahrenheit`
  );
  const data = await response.json();
  console.log(data);
  const temperature = data.current_weather.temperature;

  console.log("the current temperature is " + temperature);

  weatherOutput.innerHTML = "";
}

// submitButton.addEventListener("click", () => {
//   const inputValue = cityInput.value;
//   outputParagraph.textContent = "You entered: " + inputValue;
// });

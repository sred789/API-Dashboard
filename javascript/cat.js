const catOutput = document.getElementById("cat-output");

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

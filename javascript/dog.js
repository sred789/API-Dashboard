const dogOutput = document.getElementById("dog-output");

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

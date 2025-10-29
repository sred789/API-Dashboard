const jokeOutput = document.getElementById("joke-output");

async function getJoke() {
  try {
    const response = await fetch(
      "https://v2.jokeapi.dev/joke/Programming,Miscellaneous,Pun,Spooky,Christmas?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single"
    );
    const data = await response.json();
    const joke = data.joke;

    jokeOutput.innerHTML = joke;
  } catch (error) {
    console.error("Error fetching joke: " + error);
    jokeOutput.innerHTML = "Could not retrieve joke data.";
  }
}

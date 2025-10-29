const pokeInput = document.getElementById("pokemon-input");
const pokemonOutput = document.getElementById("pokemon-output");

async function getPokemon(pokemon) {
  try {
    if (!pokemon) {
      pokemonOutput.innerHTML = "⚠️ Please enter a Pokémon name!";
      return;
    }
    const response = await fetch(
      "https://pokeapi.co/api/v2/pokemon/" + pokemon
    );
    if (!response.ok) {
      throw new Error("Pokémon not found");
    }
    const data = await response.json();
    console.log(data);
    const name = data.name.toUpperCase();
    const id = data.id;
    const image = data.sprites.front_default;
    const types = data.types.map((t) => t.type.name).join(", ");
    const stats = data.stats
      .map((stat) => `${stat.stat.name.toUpperCase()}: ${stat.base_stat}`)
      .join("<br>");

    // display data in HTML
    pokemonOutput.innerHTML = `
      <div class="pokemon-card">
        <h3>${name} (#${id})</h3>
        <img src="${image}" alt="${name}" width="120" height="120" style="border-radius: 8px;" />
        <p><strong>Type:</strong> ${types}</p>
        <p><strong>Base Stats:</strong><br>${stats}</p>
      </div>
    `;
  } catch (error) {
    console.error("Could not retreive this pokemon");
  }
}

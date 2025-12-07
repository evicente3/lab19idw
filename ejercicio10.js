
const POKEMON_COUNT = 10; 
async function fetchPokemon(id) {
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
    const res = await fetch(url);

    if (!res.ok) {
        throw new Error(`Error al obtener Pokémon con ID ${id}`);
    }

    const data = await res.json();
    return data; 
}

function renderPokemonCard(pokemonData) {
    return `
        <div class="pokemon-card">
            <img src="${pokemonData.sprites.front_default}" alt="${pokemonData.name}">
            <h3>${pokemonData.name.toUpperCase()}</h3>
            <p>#${pokemonData.id}</p>
        </div>
    `;
}

async function cargarPokemon() {
    const listContainer = document.getElementById("pokemon-list");
    const pokemonPromises = [];

    for (let i = 1; i <= POKEMON_COUNT; i++) {
        pokemonPromises.push(fetchPokemon(i));
    }

    try {
        const allPokemonData = await Promise.all(pokemonPromises);

        let htmlContent = allPokemonData.map(renderPokemonCard).join("");
        
        listContainer.innerHTML = htmlContent;

    } catch (error) {
        console.error("Error al cargar los Pokémon:", error.message);
        listContainer.innerHTML = "<h3>Error al cargar los Pokémon.</h3>";
    }
}

cargarPokemon();
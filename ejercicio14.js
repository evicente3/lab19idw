const MAX_POKEMON_ID = 12;
const POKEMON_PER_PAGE = 3;
let allPokemonData = [];
let currentPageIndex = 0; 

async function fetchPokemon(id) {
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
    const res = await fetch(url);

    if (!res.ok) {
        throw new Error(`Error al obtener Pokémon con ID ${id}`);
    }

    return res.json();
}

async function cargarTodosLosPokemon() {
    const pokemonPromises = [];
    
  
    for (let i = 1; i <= MAX_POKEMON_ID; i++) {
        pokemonPromises.push(fetchPokemon(i));
    }

    try {
        allPokemonData = await Promise.all(pokemonPromises);
        mostrarPokemonActuales(); 
    } catch (error) {
        console.error("Error al cargar todos los Pokémon:", error.message);
        document.getElementById("pokemon-display").innerHTML = "<h3>Error al cargar los datos.</h3>";
    }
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

function mostrarPokemonActuales() {
    const displayContainer = document.getElementById("pokemon-display");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

   
    const endIndex = currentPageIndex + POKEMON_PER_PAGE;
    
   
    const currentPokemon = allPokemonData.slice(currentPageIndex, endIndex);

   
    const htmlContent = currentPokemon.map(renderPokemonCard).join("");
    displayContainer.innerHTML = htmlContent;

   
    prevBtn.disabled = currentPageIndex === 0;
    nextBtn.disabled = endIndex >= allPokemonData.length;
}


function mostrarSiguiente() {
    if (currentPageIndex + POKEMON_PER_PAGE < allPokemonData.length) {
        currentPageIndex += POKEMON_PER_PAGE;
        mostrarPokemonActuales();
    }
}

function mostrarAnterior() {
    if (currentPageIndex > 0) {
        currentPageIndex -= POKEMON_PER_PAGE;
        mostrarPokemonActuales();
    }
}

cargarTodosLosPokemon();
function generarIDAleatorio(min = 1, max = 898) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
async function obtenerPokemonAleatorio() {
    const randomId = generarIDAleatorio();
    const url = `https://pokeapi.co/api/v2/pokemon/${randomId}`;

    try {
        const res = await fetch(url);
        
        if (!res.ok) {
            throw new Error(`Pokémon con ID ${randomId} no encontrado (Código: ${res.status})`);
        }
        const data = await res.json();
        const habilidades = data.abilities.map(a => a.ability.name).join(", ");
        
        console.log(`--- Pokémon Aleatorio (ID: ${randomId}) ---`);
        console.log("Nombre:", data.name.toUpperCase());
        console.log("Peso:", data.weight);
        console.log("Altura:", data.height);
        console.log("Habilidades:", habilidades);
    } catch (error) {
        console.error("Error:", error.message);
    }
}

obtenerPokemonAleatorio();
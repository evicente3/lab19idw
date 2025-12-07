async function obtenerSpriteDeCharizard() {
    const pokemon = "charizard";
    const url = `https://pokeapi.co/api/v2/pokemon/${pokemon}`;

    try {
        const res = await fetch(url);
        
        if (!res.ok) {
            throw new Error(`Error en la solicitud para ${pokemon}: ${res.status}`);
        }
        const data = await res.json();
        const spriteUrl = data.sprites.front_default;
        
        console.log(`--- Sprite de ${pokemon.toUpperCase()} ---`);
        console.log("URL de sprites.front_default:", spriteUrl);

    } catch (error) {
        console.error("Error:", error.message);
    }
}
obtenerSpriteDeCharizard();
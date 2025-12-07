async function obtenerAlturaPesoAsync() {
    const pokemon = "pikachu";
    const url = `https://pokeapi.co/api/v2/pokemon/${pokemon}`;

    try {
        const res = await fetch(url);
        if (!res.ok) {
            throw new Error(`Error en la solicitud para ${pokemon}: ${res.status}`);
        }

        const data = await res.json();
        console.log(`--- Datos de ${pokemon.toUpperCase()} (async/await) ---`);
        console.log("Altura (decímetros):", data.height);
        console.log("Peso (hectogramos):", data.weight);

    } catch (error) {
        console.error("Error al obtener datos:", error.message);
    }
}
obtenerAlturaPesoAsync();
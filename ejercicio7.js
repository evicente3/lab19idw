async function listarPrimeros20Pokemon() {
    const url = "https://pokeapi.co/api/v2/pokemon?limit=20";

    try {
        const res = await fetch(url);
        
        if (!res.ok) {
            throw new Error(`Error en la solicitud: ${res.status}`);
        }

        const data = await res.json();
        
        console.log("--- Listado de los primeros 20 Pokémon ---");
        data.results.forEach((pokemon, index) => {
            console.log(`${index + 1}. Nombre: ${pokemon.name}`);
        });

    } catch (error) {
        console.error("Error al obtener la lista:", error.message);
    }
}

listarPrimeros20Pokemon();
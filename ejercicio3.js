async function obtenerNombrePorId() {
    const id = prompt("Ingresa el ID del Pokémon :");
    if (!id) return;
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
    try {
        const res = await fetch(url);
        if (!res.ok) {
            throw new Error(`Pokémon con ID ${id} no encontrado (Código: ${res.status})`);
        }
        const data = await res.json();
        console.log(`El Pokémon con ID ${id} es: ${data.name.toUpperCase()}`);
    } catch (error) {
        console.error("Error:", error.message);
    }
}
obtenerNombrePorId();
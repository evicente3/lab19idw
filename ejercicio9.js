async function buscarPokemon() {
    const card = document.getElementById("card");
    const input = document.getElementById("pokemonId");
    const id = input.value.trim();

    if (!id) {
        card.innerHTML = "<p>Por favor, ingresa un ID de Pokémon.</p>";
        return;
    }

    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
    card.innerHTML = "<h3>Cargando...</h3>";

    try {
        const res = await fetch(url);

        if (!res.ok) {
    
            throw new Error(`Pokémon con ID ${id} no encontrado`);
        }

        const data = await res.json();

        const habilidades = data.abilities.map(a => a.ability.name).join(", ");

        card.innerHTML = `
            <img src="${data.sprites.front_default}" alt="${data.name}">
            <h2>${data.name.toUpperCase()}</h2>
            <p><strong>ID:</strong> ${data.id}</p>
            <p><strong>Peso:</strong> ${data.weight} (hg)</p>
            <p><strong>Altura:</strong> ${data.height} (dm)</p>
            <p><strong>Habilidades:</strong> ${habilidades}</p>
        `;

    } catch (error) {
        console.error("Error:", error.message);
        card.innerHTML = `<h3>Error: ${error.message}</h3><p>Asegúrate de que el ID sea correcto.</p>`;
    }
}
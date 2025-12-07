function getTypeBadge(typeName) {
    // Genera un badge con la clase dinámica para estilos de tipo
    return `<span class="type-badge type-${typeName}">${typeName}</span>`;
}

async function buscarTipos() {
    const card = document.getElementById("card");
    const input = document.getElementById("pokemonInput");
    // Convertir a minúsculas para la URL [cite: 129]
    const query = input.value.trim().toLowerCase(); 

    if (!query) {
        card.innerHTML = "<p>Por favor, ingresa un nombre o ID.</p>";
        return;
    }

    const url = `https://pokeapi.co/api/v2/pokemon/${query}`;
    card.innerHTML = "<h3>Cargando...</h3>";

    try {
        const res = await fetch(url);

        if (!res.ok) {
            throw new Error(`Pokémon "${query}" no encontrado`);
        }

        const data = await res.json();
        
 
        const tipoBadges = data.types.map(t => {
            const typeName = t.type.name;
            return getTypeBadge(typeName);
        }).join(""); 
        card.innerHTML = `
            <img src="${data.sprites.front_default}" alt="${data.name}">
            <h2>${data.name.toUpperCase()} (#${data.id})</h2>
            <p><strong>Tipos:</strong></p>
            <div>${tipoBadges}</div>
        `;

    } catch (error) {
        console.error("Error:", error.message);
        card.innerHTML = `<h3>Error: ${error.message}</h3>`;
    }
}
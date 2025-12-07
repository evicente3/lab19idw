async function buscarEstadisticas() {
    const container = document.getElementById("stats-container");
    const input = document.getElementById("pokemonInput");
    const query = input.value.trim().toLowerCase(); 

    if (!query) {
        container.innerHTML = "<p>Por favor, ingresa un nombre o ID.</p>";
        return;
    }

    const url = `https://pokeapi.co/api/v2/pokemon/${query}`;
    container.innerHTML = "<h3>Cargando estadísticas...</h3>";

    try {
        const res = await fetch(url);

        if (!res.ok) {
            throw new Error(`Pokémon "${query}" no encontrado`);
        }

        const data = await res.json();
        
        let statsTable = `
            <div class="pokemon-header">
                <img src="${data.sprites.front_default}" alt="${data.name}">
                <h2>${data.name.toUpperCase()}</h2>
            </div>
            <h3>Estadísticas Base</h3>
            <table>
                <thead>
                    <tr><th>Estadística</th><th>Valor Base</th></tr>
                </thead>
                <tbody>
        `;
        
        data.stats.forEach(statEntry => {
            const statName = statEntry.stat.name;
            const baseStat = statEntry.base_stat;
            
            statsTable += `
                <tr>
                    <td>${statName.toUpperCase()}</td>
                    <td>${baseStat}</td>
                </tr>
            `;
        });

        statsTable += `
                </tbody>
            </table>
        `;
        
        container.innerHTML = statsTable;

    } catch (error) {
        console.error("Error:", error.message);
        container.innerHTML = `<h3>Error: ${error.message}</h3>`;
    }
}
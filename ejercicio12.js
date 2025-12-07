async function mostrarEstadisticas(nombre) {
    const url = `https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`;

    try {
        const res = await fetch(url);
        if (!res.ok) {
            throw new Error(`Pokémon "${nombre}" no encontrado`);
        }
        const data = await res.json();
        
        console.log(`--- Estadísticas Base de ${data.name.toUpperCase()} ---`);
        
        // Iterar sobre las estadísticas
        data.stats.forEach(statEntry => {
            const statName = statEntry.stat.name;
            const baseStat = statEntry.base_stat; // El valor base
            
            console.log(`- ${statName.toUpperCase()}: ${baseStat}`);
        });

    } catch (error) {
        console.error("Error:", error.message);
    }
}

mostrarEstadisticas("bulbasaur"); // Puedes cambiar "bulbasaur" por otro nombre o ID
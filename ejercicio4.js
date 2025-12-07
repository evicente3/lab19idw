const pokemon = "pikachu";
const url = `https://pokeapi.co/api/v2/pokemon/${pokemon}`;

fetch(url) 
    .then(res => {
       
        if (!res.ok) {
            throw new Error(`Error en la solicitud para ${pokemon}: ${res.status}`);
        }
        return res.json(); 
    })
    .then(data => {
      
        console.log(`--- Datos de ${pokemon.toUpperCase()} `);
        console.log("Altura (decímetros):", data.height);
        console.log("Peso (hectogramos):", data.weight);
    })
    .catch(err => {
     
        console.error("Error al obtener datos:", err);
    });
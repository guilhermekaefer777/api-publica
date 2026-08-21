async function buscarPokemons() {

    const resposta = await fetch(
        'https://pokeapi.co/api/v2/pokemon?limit=6'
    );

    const dados = await resposta.json();

    const pokemons = await Promise.all(
        dados.results.map(async (pokemon) => {

            const respostaPokemon = await fetch(pokemon.url);

            return await respostaPokemon.json();
        })
    );

    const container = document.querySelector('#pokemon-container');

    pokemons.forEach((pokemon) => {

        const card = document.createElement('div');

        card.classList.add('pokemon-card');

        card.innerHTML = `
            <img 
                src="${pokemon.sprites.front_default}" 
                alt="${pokemon.name}"
            >

            <h2>${pokemon.name}</h2>

            <p>Tipo: ${pokemon.types[0].type.name}</p>
        `;

        container.appendChild(card);
    });
}

buscarPokemons();
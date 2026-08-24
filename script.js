
/*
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

buscarPokemons();   */


async function buscarPokemons() {
    const resposta = await fetch("http://localhost:3000/pokemon");

    if (!resposta.ok) {
        console.log("Erro ao buscar Pokémon");
        return;
    }

    const pokemons = await resposta.json();

    const container = document.querySelector("#pokemon-container");

    container.innerHTML = "";

    pokemons.forEach((pokemon) => {
        const card = document.createElement("div");

        card.classList.add("pokemon-card");

        card.innerHTML = `
            <h2>${pokemon.nome}</h2>
            <p>Tipo: ${pokemon.tipo}</p>
        `;

        container.appendChild(card);
    });
}

buscarPokemons();
const formulario = document.querySelector("#pokemon-form");

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nome = document.querySelector("#nome").value;
    const tipo = document.querySelector("#tipo").value;

    const resposta = await fetch("http://localhost:3000/pokemon", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nome: nome,
            tipo: tipo
        })
    });

    const dados = await resposta.json();

    console.log(dados);
});
const carta = document.querySelector("#carta");
const nome = document.querySelector("#nome");
const id = document.querySelector("#id");
const img = document.querySelector("#img");
const tipo = document.querySelector("#tipos");
const altura = document.querySelector("#altura");
const peso = document.querySelector("#peso");
const hp = document.querySelector("#hp");
const ataque = document.querySelector("#ataque");
const defesa = document.querySelector("#defesa");
const velocidade = document.querySelector("#velocidade");

const nomeBusca = document.querySelector("#nomePokemon");
const botao = document.querySelector("#enviar");
const formulario = document.querySelector("#formulario");


async function buscarPokemon(pokemon) {


    if (pokemon === "") {
        nome.innerText = "Insira um pokemon por favor";
        return;
    }

    try {
        const resposta = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${pokemon}`
        );

        if (!resposta.ok) {
          
            nome.innerText = "Pokemon não encontrado";
            return;
        }

        const dados = await resposta.json();
        console.log("funcionou");
        return dados;




    } catch (erro) {
        nome.innerText = "Erro ao buscar Pokemon";
        console.error(erro);
    }
}

async function mostrarCarta(event, pokemon){

    event.preventDefault();

    const dadosPokemon = await buscarPokemon(pokemon);

    nome.innerText = dadosPokemon.name.charAt(0).toUpperCase() + dadosPokemon.name.slice(1);

    id.innerText = "#" + dadosPokemon.id;
    
    img.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${dadosPokemon.id}.png`;

    tipo.innerHTML = "";

    dadosPokemon.types.forEach(tipoPokemon => {

        const span = document.createElement("span");

        span.textContent = tipoPokemon.type.name.charAt(0).toUpperCase() + tipoPokemon.type.name.slice(1);

        tipo.appendChild(span);

    });

    altura.innerText = (dadosPokemon.height / 10).toString().replace(".", ",") + " m";

    peso.innerText = (dadosPokemon.weight / 10).toString().replace(".", ",") + " kg";

    hp.innerText = dadosPokemon.stats[0].base_stat;

    ataque.innerText = dadosPokemon.stats[1].base_stat;

    defesa.innerText = dadosPokemon.stats[2].base_stat;

    velocidade.innerText = dadosPokemon.stats[5].base_stat;

}

botao.addEventListener("click", (event) => {
    let pokemon = nomeBusca.value.trim().toLowerCase();
    mostrarCarta(event, pokemon)
});

formulario.addEventListener("submit", (event) => {
    let pokemon = nomeBusca.value.trim().toLowerCase();
    mostrarCarta(event, pokemon)
});
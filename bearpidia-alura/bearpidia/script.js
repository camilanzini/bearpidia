let cardContainer = document.querySelector(".card-container");
let dados = []; //a variavel LET permite que seja alterada depois, nǜo Ǹ estǭtica

const criarSlug = (texto) =>
    texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

// Seleciona o input dentro do header e adiciona o event listener
const campoBusca = document.querySelector("header input");
campoBusca.addEventListener("keyup", buscar);

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    exibirCards(dados);
}

function exibirCards(dadosParaExibir) { 
    // Limpa os cards existentes antes de exibir os novos
    cardContainer.innerHTML = "";
    for (let dado of dadosParaExibir) {
        let article = document.createElement("article");
        const classeEspecie = criarSlug(dado.nome);

        // Separa o rótulo do valor do nome científico para aplicar o itálico
        const [labelNome, valorNome] = dado.nome_cientifico.split(': ');
        const nomeCientificoHtml = `<span class="topic-label">${labelNome}:</span> <i>${valorNome}</i>`;

        // Separa o rótulo do valor do ano de descoberta
        const [labelAno, valorAno] = dado.data_descobrimento.split(': ');
        const anoDescobertaHtml = `<span class="topic-label">${labelAno}:</span> ${valorAno}`;

        article.classList.add("card", classeEspecie);
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p class="bear-meta">${nomeCientificoHtml}</p>
        <p class="bear-meta">${anoDescobertaHtml}</p>
        <p class="bear-description">${dado.descricao}</p>
        <img src="${dado.imagem}" alt="${dado.nome}" class="card-img">
        <a href="${dado.link}" target="_blank">SAIBA MAIS</a>
        `
        cardContainer.appendChild(article);
    }
}

function buscar() {
    const termoBusca = campoBusca.value.toLowerCase();
    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    exibirCards(resultados);
}

iniciarBusca();

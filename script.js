const barraPesquisa = document.querySelector("#pesquisa")
const buscarDetalhe = async (item) => {
    const resposta = await fetch(item.url)

    if(!resposta.ok){
        throw new Error(`Erro HTTP: ${resposta.status}`)
    }

    return await resposta.json()

}

const buscarDados = async () => {
    try{
        const resposta = await fetch("https://pokeapi.co/api/v2/pokemon?limit=50")

        if(!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`)
        }
        const dados = await resposta.json()

        
        const promessas = dados.results.map((item) => buscarDetalhe(item))
        const detalhes = await Promise.all(promessas)

        criarCardPokemon(detalhes)
        console.log(detalhes)

    } catch(erro) {
            console.log(`Falhou: ${erro.message}`)
    }

}


const criarCardPokemon = (listaPokemons) => {
    const sectionPokemon = document.querySelector(".pokemon-section")
    sectionPokemon.innerHTML = ""
    
    for (const pokemon of listaPokemons) {
        const cardPokemon = document.createElement("div")
        cardPokemon.classList.add("cardPokemon")
        
        const imgPokemon = document.createElement("img")
        imgPokemon.src = pokemon.sprites.other["official-artwork"].front_default 
        imgPokemon.alt = pokemon.name
        
        const namePokemon = document.createElement("p")
        namePokemon.textContent = pokemon.name
        namePokemon.classList.add("nomePokemon")

        const idPokemon = document.createElement("p")
        idPokemon.textContent = `#${pokemon.id}`
        idPokemon.classList.add("idPokemon")
        
        const typePokemon = document.createElement("p")
        typePokemon.textContent = pokemon.types.map(t => t.type.name).join(", ")
        typePokemon.classList.add("tipoPokemon")

        cardPokemon.append(imgPokemon, namePokemon, idPokemon,typePokemon)

        sectionPokemon.appendChild(cardPokemon)
        
    }
}

const pesquisarPokemon = async () => {
    const resultadoPesquisa = barraPesquisa.value.trim().toLowerCase()
    const sectionPokemon = document.querySelector(".pokemon-section")
    

    if(resultadoPesquisa === ""){
        buscarDados()
        return
    }

    try {
        const url = `https://pokeapi.co/api/v2/pokemon/${resultadoPesquisa}`

        const resultadoUrl = await buscarDetalhe({url: url})
        criarCardPokemon([resultadoUrl])
    } catch (erro) {
        sectionPokemon.textContent = 'pokemon não encontrado'
    }
}

barraPesquisa.addEventListener("keydown", (e) => {

    if(e.key === "Enter") {
        pesquisarPokemon()
    }
})


buscarDados()
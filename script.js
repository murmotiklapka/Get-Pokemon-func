async function getPokemon(pokemon, path, type, id, first) {
    let element = document.createElement(type);
    pokemon = pokemon.toLowerCase();
    if (pokemon == 'random') {
        pokemon = Math.floor(Math.random()*100+1);
    }
    let response = await fetch('https://pokeapi.co/api/v2/pokemon/'+pokemon+'/');
    const data = await response.json();
    console.log(response, data);
    if (type == "img") {
        element.src = data.sprites.other.showdown.front_shiny;
    } else if (type == 'p' || type == 'h1' || type == 'h2' || type == 'h3' || type == 'h4' || type == 'h5' || type == 'h6') {
        element.textContent = first + data[path]
    } 

    let container = document.getElementById(id);
    container.appendChild(element);
}

let pokemon_ = prompt('Print your pokemon(id or name) or 'random'.')

let id_ = 'front_shiny'
getPokemon(pokemon_, id_, "img", id_, '');
id_ = 'id'
getPokemon(pokemon_, id_, "h1", id_, 'Id = ');

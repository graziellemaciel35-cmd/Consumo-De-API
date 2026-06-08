const btn = document.querySelector('#btn')
const res = document.querySelector('.res')


function garcom() {
    let ramdom = Math.floor(Math.random() * 1026) 
    let api = fetch(`https://pokeapi.co/api/v2/pokemon/${ramdom}`)
    .then((res) => res.json())
    .then((data) =>{ 
         gerarPokemon(data)
    })
}

function gerarPokemon(data) {
    let name = data.name
    let id = data.id
    let tipo = data.types[0].type.name
    let img = data.sprites.front_default
    
     console.log(data.sprites)


    res.innerHTML = `<div class="card">
        <img src="${img}" alt="${name}">
        <div class="conteiner">    
         <div class="title">
        <h1>${name}</h1>
          <p id="poison">${tipo}</p>
      </div>
         <p>nº ${id.toString().padStart(3, '0')}</p>
     </div>
    </div>` 
}

btn.addEventListener('click',garcom)
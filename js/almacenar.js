mostrarLista();

const btnAgregar = document.querySelector("button#agregar");
btnAgregar.addEventListener("click", agregarItem)

const btnLimpiar = document.querySelector("button#limpiar");
btnLimpiar.addEventListener("click", ()=> {
    localStorage.removeItem("elementos");
    mostrarLista();
})

function agregarItem() {
    const input = document.querySelector("input#item");
    if(!input.value) return;

    const elementos = JSON.parse(localStorage.getItem("elementos"));
    if(elementos) {
        elementos.push(input.value);
        localStorage.setItem("elementos", JSON.stringify(elementos))
    } else {
        localStorage.setItem("elementos", JSON.stringify([input.value]))
    }

    input.value = "";
    mostrarLista()
}

function mostrarLista() {
    const listaDOM = document.getElementById("contenedor");
    listaDOM.innerHTML = "";
    
    const elementos = JSON.parse(localStorage.getItem("elementos"));
    elementos && elementos.forEach(ele => {
        const item = document.createElement("li");
        item.textContent = ele;
        listaDOM.appendChild(item)
    })
}
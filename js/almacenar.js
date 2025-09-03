mostrarLista();

const btnAgregar = document.querySelector("button#agregar");
btnAgregar.addEventListener("click", agregarItem);

const btnLimpiar = document.querySelector("button#limpiar");
btnLimpiar.addEventListener("click", () => {
  localStorage.removeItem("elementos");
  mostrarLista();
});

function agregarItem() {
  const input = document.querySelector("input#item");
  if (!input.value.trim()) {
    alert("Por favor completá el input");
    return;
  }

  const elementos = JSON.parse(localStorage.getItem("elementos"));
  const elementosActualizados = elementos
    ? [...elementos, input.value]
    : [input.value];

  localStorage.setItem("elementos", JSON.stringify(elementosActualizados));
  input.value = "";
  mostrarLista();
}

function mostrarLista() {
  const listaDOM = document.getElementById("contenedor");
  listaDOM.innerHTML = "";

  const elementos = JSON.parse(localStorage.getItem("elementos"));
  if (!elementos) return;
  
  elementos.forEach((ele) => {
    const item = document.createElement("li");
    item.textContent = ele;
    listaDOM.appendChild(item);
  });
}

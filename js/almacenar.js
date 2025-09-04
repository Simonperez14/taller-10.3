
// Cargar los elementos almacenados en localStorage
function cargarItems() {
    // Obtener la cadena desde el localstorage
    let items = JSON.parse(localStorage.getItem('itemsAlmacenados'));

    // Si hay elementos, agregarlos a la lista
    if (items !== null) {
        itemsAlmacenados = items;
        items.forEach(function(item) {
            let li = document.createElement('li');
            li.classList.add('list-group-item');
            li.textContent = item;
            listaItems.appendChild(li);
        });
    }
}

// Lista que contiene los items
const listaItems = document.getElementById('contenedor');

// Array para almacenar los items
let itemsAlmacenados = [];

// Evento al clickear el boton Agregar
document.getElementById('agregar').addEventListener('click', function() {

    let item = document.getElementById('item').value;
    if (item) {
        let li = document.createElement('li');
        li.classList.add('list-group-item');
        li.textContent = item;
        listaItems.appendChild(li);
    }
    document.getElementById('item').value = '';
    itemsAlmacenados.push(item);
    actualizarItems(itemsAlmacenados);
});

// Evento al clickear el boton Limpiar
document.getElementById('limpiar').addEventListener('click', function() {
    localStorage.clear();
    itemsAlmacenados = [];
    listaItems.innerHTML = '';
});

function actualizarItems(itemsAlmacenados) {
    localStorage.setItem('itemsAlmacenados', JSON.stringify(itemsAlmacenados));
}

// Cargar los items al iniciar la pagina
cargarItems();
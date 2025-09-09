
let searchQuery = '';

// Cargar los elementos almacenados en localStorage
function cargarItems() {
    // Limpiar la lista antes de cargar
    listaItems.innerHTML = '';

    // Obtener la cadena desde el localstorage
    let items = JSON.parse(localStorage.getItem('itemsAlmacenados'));

    // Si hay elementos, agregarlos a la lista
    if (items !== null) {
        itemsAlmacenados = items;
        for (let i = 0; i < items.length; i++) {
            if (searchQuery && !items[i].toLowerCase().includes(searchQuery.toLowerCase())) {
                continue; // Saltar este item si no coincide con la busqueda
            }

            let li = document.createElement('li');
            li.classList.add('list-group-item');
            li.textContent = items[i];
            listaItems.appendChild(li);

            let btnclose = document.createElement('button');
            btnclose.classList.add('btn-close', 'position-absolute', 'top-0', 'end-0', 'm-2');
            btnclose.addEventListener('click', function () {
                eliminarItem(i);
            });
            li.appendChild(btnclose);
        }
    }
}

// Lista que contiene los items
const listaItems = document.getElementById('contenedor');

// Array para almacenar los items
let itemsAlmacenados = [];

// Evento al clickear el boton Agregar
document.getElementById('agregar').addEventListener('click', function () {
    // Obtener el valor del input
    let item = document.getElementById('item').value;

    // Si el input no esta vacio, agregar el item al array y actualizar el localStorage
    if (item) {
        document.getElementById('item').value = '';
        itemsAlmacenados.push(item);
        actualizarItems(itemsAlmacenados);
        cargarItems();
    }
});

// Evento al clickear el boton Limpiar
document.getElementById('limpiar').addEventListener('click', function () {
    localStorage.clear();
    itemsAlmacenados = [];
    listaItems.innerHTML = '';
});

function actualizarItems(itemsAlmacenados) {
    localStorage.setItem('itemsAlmacenados', JSON.stringify(itemsAlmacenados));
}

// Eliminar item
function eliminarItem(index) {
    itemsAlmacenados.splice(index, 1);
    actualizarItems(itemsAlmacenados);
    cargarItems();
}

// Buscar items
document.getElementById('item2').addEventListener('input', function () {
    let texto = this.value.toLowerCase().trim();

    listaItems.innerHTML = '';

    // Filtra los elementos almacenados en LocarStorage
    let filtrados = itemsAlmacenados.filter(i => i.toLowerCase().includes(texto));

    if (filtrados.length === 0) {
        let li = document.createElement('li');
        li.classList.add('list-group-item', 'text-muted');
        li.textContent = 'No se encontraron simulitudes';
        listaItems.appendChild(li);
    } else {
        searchQuery = texto;
        cargarItems();
    }
})

// Cargar los items al iniciar la pagina
cargarItems();
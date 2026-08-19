let API = "https://unpkg.com/minecraft-textures/dist/textures/json/1.16.json";

let contenedor = document.querySelector("#contenedorObjetos");
let busqueda = document.querySelector("#busqueda");
let botonbuscar = document.querySelector("#botonbuscar");
let botontodo = document.querySelector("#botontodo");

let objetos = [];

let mostrarObjetos = (lista) => {

    contenedor.innerHTML = "";

    lista.forEach(objeto => {

        contenedor.innerHTML += `
            <div class="tarjeta">
                <img src="${objeto.texture}">
                <h2>${objeto.readable}</h2>
            </div>
        `;

    });

};

fetch(API)
.then(respuesta => respuesta.json())
.then(datos => {

    objetos = datos.items;

    mostrarObjetos(objetos.slice(0, 50));

});

// Aclaración: hubo intervención de IA en esta parte.
// La función ".slice(0, 50)" limita la cantidad de objetos que se muestran
// en pantalla a 50. Esto evita sobrecargar la página con demasiados elementos


botonbuscar.onclick = () => {

    let texto = busqueda.value;
    let resultados = [];

    objetos.forEach(objeto => {

        if (objeto.readable.includes(texto)) {

            resultados.push(objeto);

        }

    });

    mostrarObjetos(resultados);

};

botontodo.onclick = () => {

    mostrarObjetos(objetos.slice(0, 50));

};
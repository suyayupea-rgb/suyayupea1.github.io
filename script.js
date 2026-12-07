
const busqueda = document.getElementById("busqueda");
const sugerencias = document.getElementById("sugerencias");
const mensaje = document.getElementById("mensaje");

const opcionesBusqueda = [
    "Plataforma de estudio",
    "Universidad Pública de El Alto",
    "UPEA Derecho SUYAY",
    "Inscripciones universitarias",
    "Gestión académica 2026"
];

function abrirPaginaSuyay() {
    window.location.href = "suyay.html";
}

busqueda.addEventListener("input", function () {
    const texto = busqueda.value.trim().toLowerCase();

    sugerencias.innerHTML = "";
    mensaje.textContent = "";

    if (texto === "") {
        return;
    }

    const resultados = opcionesBusqueda.filter(opcion =>
        opcion.toLowerCase().includes(texto)
    );

    if (resultados.length === 0) {
        agregarSugerencia("Buscar: " + busqueda.value);
    } else {
        resultados.forEach(opcion => {
            agregarSugerencia(opcion);
        });
    }

    mensaje.textContent = "¿Qué estás buscando? " + busqueda.value;
});

function agregarSugerencia(texto) {
    const elemento = document.createElement("div");
    elemento.className = "sugerencia";
    elemento.textContent = "⌕  " + texto;

    elemento.addEventListener("click", abrirPaginaSuyay);

    sugerencias.appendChild(elemento);
}

busqueda.addEventListener("keydown", function (evento) {
    if (evento.key === "Enter" && busqueda.value.trim() !== "") {
        abrirPaginaSuyay();
    }
});

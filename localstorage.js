console.log("JS funcionando");

// ================= REGISTRO =================
document.getElementById("formRegistro").addEventListener("submit", function (e) {
    e.preventDefault();

    const user = document.getElementById("inputUserReg").value;
    const pass = document.getElementById("inputPasswordReg").value;
    const confirm = document.getElementById("inputConfirmPassword").value;

    if (pass !== confirm) {
        alert("Las contraseñas no coinciden ❌");
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    usuarios.push({ user, pass });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Registro exitoso ✅");
    document.getElementById("login-tab").click();
});

// ================= LOGIN =================
document.getElementById("formLogin").addEventListener("submit", function (e) {
    e.preventDefault();

    const user = document.getElementById("inputUser").value;
    const pass = document.getElementById("inputPassword").value;

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const encontrado = usuarios.find(u => u.user === user && u.pass === pass);

    if (!encontrado) {
        alert("Usuario o contraseña incorrectos ❌");
        return;
    }

    document.getElementById("loginSection").style.display = "none";
document.getElementById("mainContent").style.display = "block";

// Cambiar texto Login por nombre usuario
document.getElementById("loginText").textContent = user;

mostrarPeliculas(peliculas);
alert("✅ Bienvenido " + user);

});

// ================= PELÍCULAS =================
const peliculasBase = [
    { titulo: "Matrix", genero: "Acción", imagen: "https://image.tmdb.org/t/p/w500/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg", calificacion: 8.7 },
    { titulo: "John Wick", genero: "Acción", imagen: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg", calificacion: 7.9 },
    { titulo: "Mad Max", genero: "Acción", imagen: "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg", calificacion: 8.1 },

    { titulo: "Titanic", genero: "Drama", imagen: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg", calificacion: 7.9 },
    { titulo: "Joker", genero: "Drama", imagen: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg", calificacion: 8.5 },
    { titulo: "Forrest Gump", genero: "Drama", imagen: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg", calificacion: 8.8 },

    { titulo: "Interstellar", genero: "Ciencia Ficción", imagen: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", calificacion: 8.6 },
    { titulo: "Inception", genero: "Ciencia Ficción", imagen: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg", calificacion: 8.8 },

    { titulo: "El Conjuro", genero: "Terror", imagen: "https://image.tmdb.org/t/p/w500/4U7hpTK0XTQBKT5X60bKmJd05ha.jpg", calificacion: 7.5 }
];

// GUARDAR SOLO UNA VEZ
if (!localStorage.getItem("peliculas")) {
    localStorage.setItem("peliculas", JSON.stringify(peliculasBase));
}

let peliculas = JSON.parse(localStorage.getItem("peliculas"));

// ================= ELEMENTOS =================
const gridPeliculas = document.getElementById("gridPeliculas");
const selectGenero = document.getElementById("selectGenero");
const inputBuscar = document.getElementById("inputBuscar");

// ================= UTIL =================
const normalizar = texto =>
    texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

// ================= MOSTRAR =================
function mostrarPeliculas(lista) {
    gridPeliculas.innerHTML = "";

    if (lista.length === 0) {
        gridPeliculas.innerHTML = `
            <div class="col-12 text-center text-muted">
                No se encontraron películas
            </div>`;
        return;
    }

    lista.forEach(p => {
        gridPeliculas.innerHTML += `
        <div class="col-md-3 mb-4">
            <div class="card bg-dark text-white h-100">
                <img src="${p.imagen}" class="card-img-top" style="height:300px; object-fit:cover;">
                <div class="card-body text-center">
                    <h6>${p.titulo}</h6>
                    <small>${p.genero}</small>
                    <p>⭐ ${p.calificacion}</p>
                </div>
            </div>
        </div>`;
    });
}

// ================= FILTROS (BUSCADOR + SELECT) =================
function aplicarFiltros() {
    const texto = normalizar(inputBuscar.value);
    const generoSeleccionado = selectGenero.value;
    const generoNormalizado = generoSeleccionado ? normalizar(generoSeleccionado) : "";

    const resultado = peliculas.filter(p => {
        const titulo = normalizar(p.titulo);
        const genero = normalizar(p.genero);

        const coincideTexto =
            titulo.includes(texto) || genero.includes(texto);

        const coincideGenero =
            !generoNormalizado || genero === generoNormalizado;

        return coincideTexto && coincideGenero;
    });

    mostrarPeliculas(resultado);
}

// ================= EVENTOS =================
inputBuscar.addEventListener("input", aplicarFiltros);
selectGenero.addEventListener("change", aplicarFiltros);


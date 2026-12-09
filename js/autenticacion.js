
let usuariosRegistrados = JSON.parse(localStorage.getItem("usuarios")) || [];
let usuarioActual = JSON.parse(localStorage.getItem("usuarioActual")) || null;

const btnHamburguesa = document.getElementById("btn-hamburguesa");
const mainNav = document.getElementById("main-nav");

const modalLogin = document.getElementById("modal-login");
const modalRegistro = document.getElementById("modal-registro");
const btnAuthNav = document.getElementById("btn-auth-nav");
const spanUsuario = document.getElementById("usuario-logueado");
const btnCerrarSesion = document.getElementById("btn-cerrar-sesion");

if (btnHamburguesa) {
    btnHamburguesa.addEventListener("click", () => {
    mainNav.classList.toggle("activo");
    });
}

function actualizarUIAuth() {
    if (usuarioActual) {
        btnAuthNav.style.display = "none";
        spanUsuario.style.display = "inline-block";
        spanUsuario.textContent = `👤 ${usuarioActual.usuario}`;
        btnCerrarSesion.style.display = "inline-block";
    }
    else {
        btnAuthNav.style.display = "inline-block";
        spanUsuario.style.display = "none";
        btnCerrarSesion.style.display = "none";
    }
}


btnAuthNav.addEventListener("click", () => modalLogin.showModal());
document.getElementById("cerrar-login").addEventListener("click", () => modalLogin.close());
document.getElementById("cerrar-registro").addEventListener("click", () => modalRegistro.close());


document.getElementById("link-ir-registro").addEventListener("click", (e) => {
    e.preventDefault();
    modalLogin.close();
    modalRegistro.showModal();
});

document.getElementById("link-ir-login").addEventListener("click", (e) => {
    e.preventDefault();
    modalRegistro.close();
    modalLogin.showModal();
});


document.getElementById("form-registro").addEventListener("submit", (e) => {
    e.preventDefault();
    const usuario = document.getElementById("reg-usuario").value.trim();
    const correo = document.getElementById("reg-correo").value.trim();
    const pass = document.getElementById("reg-pass").value.trim();

    if (usuariosRegistrados.some(u => u.usuario === usuario)) {
        alert("Ese nombre de usuario ya existe.");
        return;
    }

    
    usuariosRegistrados.push({ usuario, correo, pass });
    localStorage.setItem("usuarios", JSON.stringify(usuariosRegistrados));

    alert("¡Registro exitoso! Puedes iniciar sesión.");
    e.target.reset();
    modalRegistro.close();
    modalLogin.showModal(); 
});

document.getElementById("form-login").addEventListener("submit", (e) => {
    e.preventDefault();
    const usuario = document.getElementById("login-usuario").value.trim();
    const pass = document.getElementById("login-pass").value.trim();

    const encontrado = usuariosRegistrados.find(u => u.usuario === usuario && u.pass === pass);

    if (encontrado) {
        usuarioActual = encontrado;
        localStorage.setItem("usuarioActual", JSON.stringify(usuarioActual));
        actualizarUIAuth();
        e.target.reset();
        modalLogin.close();
        alert(`¡Bienvenido, ${usuarioActual.usuario}!`);
    }
    else alert("Usuario o contraseña incorrectos.");
    
});

btnCerrarSesion.addEventListener("click", () => {
    usuarioActual = null;
    localStorage.removeItem("usuarioActual");
    actualizarUIAuth();
    alert("Has cerrado sesión.");
});

actualizarUIAuth();

let carrito = [];
let totalActual = 0;

const modal = document.getElementById("modal-carrito");
const btnCerrar = document.getElementById("btn-cerrar-modal");
const btnCarrito = document.getElementById("btn-carrito");
const reporteCarrito = document.getElementById("reporte-carrito");
const totalPagarTxt = document.getElementById("total-pagar");
const formCompra = document.getElementById("form-compra");
const inputDireccion = document.getElementById("direccion-cliente");
const inputTelefono = document.getElementById("telefono-cliente");
const inputMontoPago = document.getElementById("monto-pago");
const btnAgregar = document.querySelectorAll(".btn-agregar");

function agregarProducto(nombre, precio) {
    const itemExistente = carrito.find(i => i.nombre === nombre);
    if (itemExistente) itemExistente.cantidad += 1;
    else carrito.push({ nombre, precio, cantidad: 1 });
    alert(`¡Se agregó ${nombre} al carrito con éxito!`);
}

function restarProducto(nombre) {
    const index = carrito.findIndex(i => i.nombre === nombre);
    if (index !== -1) {
        if (carrito[index].cantidad > 1) carrito[index].cantidad -= 1;
        
        else carrito.splice(index, 1);
        
        mostrarReporte();
    }
}

function mostrarReporte() {
    reporteCarrito.innerHTML = "";
    if (carrito.length === 0) {
        reporteCarrito.innerHTML = "<p style='text-align:center;'>El carrito está vacío actualmente.</p>";
    }

    let sumaTotal = 0;

    carrito.forEach(i => {
        const subtotal = i.precio * i.cantidad;
        sumaTotal += subtotal;

        const divItem = document.createElement("div");
        divItem.className = "item-reporte";
        divItem.innerHTML = `
            <span>${i.nombre} x ${i.cantidad}</span>
            <div>
                <span>S/ ${subtotal.toFixed(2)}</span>
                <button type="button" class="btn-eliminar-item" data-name="${i.nombre}" title="Quitar uno">-</button>
            </div>
        `;
        reporteCarrito.appendChild(divItem);
    });

    totalActual = sumaTotal;
    totalPagarTxt.textContent = `Total a pagar: S/ ${sumaTotal.toFixed(2)}`;

    document.querySelectorAll(".btn-eliminar-item").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const nombreProd = e.target.getAttribute("data-name");
            restarProducto(nombreProd);
        });
    });
}

btnCarrito.addEventListener("click", () => {
    mostrarReporte();
    const opcion = document.querySelector('input[name="tipo-entrega"]');
    opcion.checked = true;
    inputDireccion.required = true;
    inputDireccion.style.display = "block";
    modal.showModal();
});

btnCerrar.addEventListener("click", () => modal.close());

btnAgregar.forEach(btn => {
    btn.addEventListener("click", (e) => {
        const nombre = e.target.getAttribute("data-name");
        const precio = parseFloat(e.target.getAttribute("data-price"));
        agregarProducto(nombre, precio);
    });
});

document.querySelectorAll('input[name="tipo-entrega"]').forEach(i => {
    i.addEventListener('change', (e) => {
        if (e.target.value.trim().toLowerCase() === "recojo") {
            inputDireccion.required = false;
            inputDireccion.style.display = "none";
        } else {
            inputDireccion.required = true;
            inputDireccion.style.display = "block";
        }
    });
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
});

formCompra.addEventListener("submit", (e) => {
    e.preventDefault();


    if (!usuarioActual) {
        alert("Debes iniciar sesión para completar tu pedido.");
        modal.close();
        modalLogin.showModal(); 
        return;
    }

    
    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    if (inputTelefono.value.trim() === "") {
        alert("Debe completar los campos.");
        return;
    }

    if (!/^9[0-9]{8}$/.test(inputTelefono.value.trim())) {
        alert("Debe ingresar un número válido.");
        return;
    }

    const montoIngresado = parseFloat(inputMontoPago.value);
    if (isNaN(montoIngresado) || montoIngresado <= 0) {
        alert("Por favor, ingresa un monto de pago válido.");
        return;
    }

    if (montoIngresado < totalActual) {
        alert(`El monto ingresado (S/ ${montoIngresado.toFixed(2)}) es menor al total a pagar (S/ ${totalActual.toFixed(2)}).`);
        return;
    }

    const vuelto = montoIngresado - totalActual;

    alert(`¡Compra Registrada Exitosamente!\n¡Muchas gracias por elegirnos!`);

    modal.close();
    carrito = [];
    totalActual = 0;
    formCompra.reset();
    inputDireccion.style.display = "block";
});

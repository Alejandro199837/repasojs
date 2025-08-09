const calcular = () => {
    // Obtener elementos de los campos
    const producto = document.getElementById("producto");
    const precio = document.getElementById("precio");
    const cantidad = document.getElementById("cantidad");
    const ivaInput = document.getElementById("iva");
    const totalInput = document.getElementById("total");

    // Obtener valores y eliminar espacios en blanco
    const productoValue = producto.value.trim();
    const precioValue = precio.value.trim();
    const cantidadValue = cantidad.value.trim();

    // Verificar si los campos están vacíos
    let isValid = true;

    // Validar producto
    if (productoValue === "") {
        producto.classList.add("error");
        isValid = false;
    } else {
        producto.classList.remove("error");
        producto.classList.add("success");
    }

    // Validar precio
    if (precioValue === "") {
        precio.classList.add("error");
        isValid = false;
    } else {
        precio.classList.remove("error");
        precio.classList.add("success");
    }

    // Validar cantidad
    if (cantidadValue === "") {
        cantidad.classList.add("error");
        isValid = false;
    } else {
        cantidad.classList.remove("error");
        cantidad.classList.add("success");
    }

    if (!isValid) {
        alert("Por favor, complete todos los campos.");
        return; // Salir de la función si hay campos vacíos
    }

    // Convertir a números
    const precioNum = parseFloat(precioValue);
    const cantidadNum = parseInt(cantidadValue);

    // Validar que sean números
    if (isNaN(precioNum) || isNaN(cantidadNum)) {
        alert("Por favor, ingrese valores numéricos válidos.");
        return; // Salir de la función si no son números
    }

    // Crear variables de cálculos
    const subtotal = cantidadNum * precioNum;
    const iva = subtotal * 0.19;
    const total = (subtotal + iva).toLocaleString();

    // Mostrar resultados
    ivaInput.value = iva.toLocaleString();
    totalInput.value = total;
}

// Agregar el evento de clic al botón "calcular"
document.getElementById("calcular").addEventListener("click", calcular);

const calcularEdad = () => {
    const anoNacimiento = document.getElementById("ano").value.trim();
    const resultadoEdad = document.getElementById("resultado-edad");

    // Verificar si el campo está vacío
    if (anoNacimiento === "") {
        document.getElementById("ano").classList.add("error");
        resultadoEdad.textContent = "";
        alert("Por favor, ingrese su año de nacimiento.");
        return; // Salir de la función si el campo está vacío
    } else {
        document.getElementById("ano").classList.remove("error");
        document.getElementById("ano").classList.add("success");
    }

    const anoNacimientoNum = parseInt(anoNacimiento);
    const anoActual = new Date().getFullYear();
    
    // Validar que sea un número
    if (isNaN(anoNacimientoNum)) {
        alert("Por favor, ingrese un año válido.");
        return; // Salir de la función si no es un número
    }

    // Calcular la edad
    const edad = anoActual - anoNacimientoNum;

    // Mostrar resultado
    resultadoEdad.textContent = edad;
}

// Agregar el evento de clic al botón "Calcular Edad"
document.getElementById("edad").addEventListener("click", calcularEdad);

// callback/scripts.js
document.addEventListener('DOMContentLoaded', () => {
    console.log("Bienvenido a la página de Callback");
});


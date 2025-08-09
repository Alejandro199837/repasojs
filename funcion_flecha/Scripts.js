// Función para calcular total de venta 💵
document.getElementById('botonCompra').addEventListener("click", () => {
    let producto = document.getElementById('producto').value;
    let cantidad = parseInt(document.getElementById('cantidad').value);
    let precio = parseFloat(document.getElementById('precio').value);
    const resultado = document.getElementById('resultado_Compra');

    if (producto === "" || isNaN(cantidad) || isNaN(precio)) {
        resultado.value = "❌ Llene todos los campos";
        resultado.style.background = "red";
    } else if (cantidad < 1) {
        resultado.value = "❌ La cantidad debe ser mayor a cero";
        resultado.style.background = "red";
    } else if (precio < 1) {
        resultado.value = "❌ El precio debe ser mayor a cero";
        resultado.style.background = "red";
    } else {
        resultado.value = (cantidad * precio).toLocaleString();
        resultado.style.background = "white";
    }
});

// Función flecha para saludar 👋🏻
document.getElementById('miBoton').addEventListener("click", () => {
    const nombre = document.getElementById('miInput').value;
    const resultado = document.getElementById('resultado');

    if (nombre.trim() === "") {
        resultado.textContent = "❌ Por favor ingrese un nombre.";
        resultado.style.color = "red";
    } else {
        resultado.textContent = `Hola, ${nombre}! 👋🏻`;
        resultado.style.color = "green";
    }
});

// Función flecha para sumar 🧮
document.getElementById('botonSumar').addEventListener("click", () => {
    const n1 = parseFloat(document.getElementById('n1').value);
    const n2 = parseFloat(document.getElementById('n2').value);
    const resultadoSuma = document.getElementById('resultadoSuma');

    if (isNaN(n1) || isNaN(n2)) {
        resultadoSuma.textContent = "❌ Ingrese ambos números.";
        resultadoSuma.style.color = "red";
    } else {
        resultadoSuma.textContent = `Resultado: ${n1 + n2}`;
        resultadoSuma.style.color = "green";
    }
});

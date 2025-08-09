function saludar() {
    // Variable let const
    let texto = document.getElementById("miInput").value;

    if (texto == "") {
        document.getElementById("Resultado").innerText = "❌ No puede estar vacio";
        document.getElementById("miInput").style.backgroundColor = "red";
    } else {
        document.getElementById("Resultado").innerText = texto;
        document.getElementById("miInput").value = "";

        document.getElementById("boton").style.background = "green";
        document.getElementById("boton").innerText = "Funciono ✔";
    }
}

function calcular() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);

    let operacion = document.getElementById("operacion").value;

    if (operacion == "sumar") {
        document.getElementById("resultadoCalculadora").innerText = num1 + num2;
    } else if (operacion == "restar") {
        document.getElementById("resultadoCalculadora").innerText = num1 - num2;
    } else if (operacion == "multiplicar") {
        document.getElementById("resultadoCalculadora").innerText = num1 * num2;
    } else if (operacion == "dividir") {
        document.getElementById("resultadoCalculadora").innerText = num1 / num2;
    } else {
        document.getElementById("resultadoCalculadora").innerText = "Operación no válida";
    }
}
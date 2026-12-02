const Numero = document.getElementById("numeroInput");
const btnCalcular = document.getElementById("calcular");
const mensajeRes = document.getElementById("resultado");

function factorial(n) {
    if (n < 0) {
        mensajeRes.textContent =
            "El factorial no está definido para números negativos";
    }
    if (n === 0 || n === 1) {
        return 1;
    }
    return n * factorial(n - 1);
}

function procesoCalculo() {
    const valorIngresado = Numero.value.trim();

    if (valorIngresado === "") {
        mensajeRes.textContent = "Error: debes ingresar un número entero.";
        Numero.value = "";
        Numero.focus();
        return;
    }

    const numero = Number(valorIngresado);

    const res = factorial(numero);
    mensajeRes.textContent = `El factorial de ${numero} es: ${res}`;
    console.log(`El factorial de ${numero} es: ${res}`);
}

btnCalcular.addEventListener("click", procesoCalculo);
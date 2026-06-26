const botonAgregar = document.getElementById("agregarParametro");

botonAgregar.addEventListener("click", function() {

    const nuevoParametro = document.createElement("div");
    nuevoParametro.className = "parametro";

    nuevoParametro.innerHTML = `
    <input class="nombreParametro" type="text" placeholder="Nombre del parámetro">
    <input class="valorMedido" type="number" placeholder="Valor medido">
    <input class="valorECA" type="number" placeholder="Valor ECA">

    <select class="tipoLimite">
        <option value="maximo">Máximo permitido</option>
        <option value="minimo">Mínimo requerido</option>
    </select>
`;

    document.getElementById("listaParametros").appendChild(nuevoParametro);

});
const reglasParametros = {
    "ph": "rango",
    "oxígeno disuelto": "minimo",
    "oxigeno disuelto": "minimo",
    "od": "minimo",

    "dbo5": "maximo",
    "dqo": "maximo",
    "nitratos": "maximo",
    "nitritos": "maximo",
    "fosfatos": "maximo",
    "fosforo": "maximo",
    "coliformes fecales": "maximo",
    "coliformes termotolerantes": "maximo",
    "turbidez": "maximo",
    "conductividad": "maximo",
    "amonio": "maximo",
    "amoniaco": "maximo"
};
const botonCalcular = document.getElementById("calcularICA");

botonCalcular.addEventListener("click", function() {

    const nombres = document.querySelectorAll(".nombreParametro");
    const valores = document.querySelectorAll(".valorMedido");
    const ecas = document.querySelectorAll(".valorECA");
    const tipos = document.querySelectorAll(".tipoLimite");
    if (nombres.length === 0) {
    document.getElementById("resultadoICA").innerHTML =
    "Debe agregar al menos un parámetro antes de calcular.";
    return;
}

    let resultado = "";
    let noCumplen = 0;
    let datosFallados = 0;
let sumaExcursiones = 0;

    for (let i = 0; i < nombres.length; i++) {
        if (nombres[i].value === "" || valores[i].value === "" || ecas[i].value === "") {
    document.getElementById("resultadoICA").innerHTML =
    "Complete todos los campos antes de calcular.";
    return;
}

        const valorMedido = Number(valores[i].value);
        const valorECA = Number(ecas[i].value);
        if (valorMedido < 0 || valorECA < 0) {
    document.getElementById("resultadoICA").innerHTML =
    "Los valores medidos y los ECA no pueden ser negativos.";
    return;
}
if (nombres[i].value.toLowerCase() === "ph" && (valorMedido < 0 || valorMedido > 14)) {
    document.getElementById("resultadoICA").innerHTML =
    "El pH debe estar entre 0 y 14.";
    return;
}

        let estado = "";

        let excursion = 0;

const nombre = nombres[i].value.toLowerCase().trim();

let tipoLimite = reglasParametros[nombre];

if (!tipoLimite) {
    tipoLimite = tipos[i].value;
}

if (tipoLimite === "maximo") {

    if (valorMedido <= valorECA) {
        estado = "Cumple";
    } else {
        estado = "No cumple";
        noCumplen++;
        datosFallados++;

        excursion = (valorMedido / valorECA) - 1;
        sumaExcursiones += excursion;
    }

} else if (tipoLimite === "minimo") {

    if (valorMedido >= valorECA) {
        estado = "Cumple";
    } else {
        estado = "No cumple";
        noCumplen++;
        datosFallados++;

        excursion = (valorECA / valorMedido) - 1;
        sumaExcursiones += excursion;
    }

}
else if (tipoLimite === "rango") {

    const phMin = 6.5;
    const phMax = 8.5;

    if (valorMedido >= phMin && valorMedido <= phMax) {

        estado = "Cumple";

    } else {

        estado = "No cumple";
        noCumplen++;
        datosFallados++;

        if (valorMedido < phMin) {
            excursion = (phMin / valorMedido) - 1;
        } else {
            excursion = (valorMedido / phMax) - 1;
        }

        sumaExcursiones += excursion;
    }

}

        resultado += nombres[i].value + ": " + estado + "<br>";
    }

    const totalParametros = nombres.length;

const F1 = (noCumplen / totalParametros) * 100;
const totalDatos = valores.length;
const F2 = (datosFallados / totalDatos) * 100;
const nse = sumaExcursiones / totalDatos;
const F3 = (nse / (nse + 1)) * 100;
const ICA = 100 - (Math.sqrt((F1 * F1) + (F2 * F2) + (F3 * F3)) / 1.732);
let categoria = "";

if (ICA >= 95) {
    categoria = "Excelente";
} else if (ICA >= 80) {
    categoria = "Buena";
} else if (ICA >= 65) {
    categoria = "Regular";
} else if (ICA >= 45) {
    categoria = "Marginal";
} else {
    categoria = "Deficiente";
}

document.getElementById("resultadoICA").innerHTML =
resultado +
"<br><br>Incumplen: " + noCumplen +
"<br>F1: " + F1.toFixed(2) +
"<br>F2: " + F2.toFixed(2) +
"<br>F3: " + F3.toFixed(2) +
"<br>ICA: " + ICA.toFixed(2) +
"<br>Categoría: " + categoria;
const resultadoCaja = document.getElementById("resultadoICA");

if (categoria === "Excelente") {
    resultadoCaja.style.borderColor = "#198754";
} else if (categoria === "Buena") {
    resultadoCaja.style.borderColor = "#20c997";
} else if (categoria === "Favorable") {
    resultadoCaja.style.borderColor = "#6fef00";
} else if (categoria === "Regular") {
    resultadoCaja.style.borderColor = "#ffc107";
} else {
    resultadoCaja.style.borderColor = "#dc3545";
}

});
const botonCargar = document.getElementById("cargarParametros");

botonCargar.addEventListener("click", function() {

    const parametros = [
        "pH",
        "Oxígeno Disuelto",
        "DBO5",
        "Nitratos",
        "Fosfatos",
        "Coliformes Fecales"
    ];

    const lista = document.getElementById("listaParametros");

if (lista.children.length > 0) {
    return;
}

for (let i = 0; i < parametros.length; i++) {

    const nuevoParametro = document.createElement("div");

    nuevoParametro.className = "parametro";

        nuevoParametro.innerHTML = `
    <input class="nombreParametro" type="text" placeholder="Nombre del parámetro">
    <input class="valorMedido" type="number" placeholder="Valor medido">
    <input class="valorECA" type="number" placeholder="Valor ECA">

    <select class="tipoLimite">
        <option value="maximo">Máximo permitido</option>
        <option value="minimo">Mínimo requerido</option>
    </select>
`;

        lista.appendChild(nuevoParametro);
    }

});
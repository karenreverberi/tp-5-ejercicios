// EJERCICIO 1
const alumnos = ["ana", "juan", "valentina", "lucas", "andres"];

let empiezanConA = 0;
let nombreMasLargo = alumnos[0];

for (let i = 0; i < alumnos.length; i++) {
    if (alumnos[i][0].toLowerCase() === "a") {
        empiezanConA++;
    }

    if (alumnos[i].length > nombreMasLargo.length) {
        nombreMasLargo = alumnos[i];
    }
}

console.log("Cantidad de nombres que empiezan con A: " + empiezanConA);
console.log("El nombre más largo es: " + nombreMasLargo);



// EJERCICIO 2
let palabra;
let contadorMasDe5 = 0;

do {
    palabra = prompt("Ingrese una palabra. Escriba 'fin' para terminar:");

    if (palabra !== "fin" && palabra.length > 5) {
        contadorMasDe5++;
    }

} while (palabra !== "fin");

alert("La cantidad de palabras con más de 5 letras es: " + contadorMasDe5);



// EJERCICIO 4
let numeros = [];
let suma = 0;

for (let i = 0; i < 5; i++) {
    let numero = Number(prompt("Ingrese el número " + (i + 1) + ":"));
    numeros.push(numero);
    suma += numero;
}

let promedio = suma / numeros.length;
let mayoresAlPromedio = 0;

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] > promedio) {
        mayoresAlPromedio++;
    }
}

alert("El promedio es: " + promedio);
alert("Cantidad de números mayores al promedio: " + mayoresAlPromedio);



// EJERCICIO 7
const logs = ["Error", "ok", "ERROR", "warning", "error"];

let cantidadError = 0;

for (let i = 0; i < logs.length; i++) {
    if (logs[i].toLowerCase() === "error") {
        cantidadError++;
    }
}

console.log("La palabra 'error' aparece " + cantidadError + " veces.");



// EJERCICIO 8
let numeros = [];

for (let i = 0; i < 6; i++) {
    let numero = Number(prompt("Ingrese el número " + (i + 1) + ":"));
    numeros.push(numero);
}

let mayorDiferencia = Math.abs(numeros[1] - numeros[0]);

for (let i = 1; i < numeros.length - 1; i++) {
    let diferencia = Math.abs(numeros[i + 1] - numeros[i]);

    if (diferencia > mayorDiferencia) {
        mayorDiferencia = diferencia;
    }
}

alert("La mayor diferencia entre dos números consecutivos es: " + mayorDiferencia);

// Ejercicio 1.
/*
let nombre = "Valeria";
let edad = 27;
let esEstudiante = true;
*/
/*

// Ejercicio 2.
let sinValor = undefined;
let valorNulo = null;

console.log(sinValor, valorNulo); // undefined null

*/

//Datos del teclado
// Ejercicio 1

const prompt = require("prompt-sync")();
/*
let anioNacimiento = prompt("Introduce tu año de nacimiento:")
let anioActual = 2026 - anioNacimiento;
console.log("Tu edad es: " + anioActual);

*/
//Ejercicio 2

/*
let numero1 = prompt("Introduce el primero número:");
let numero2 = prompt("Introduce el segundo número:");
console.log("La suma de los números es: " + (parseFloat(numero1) + parseFloat(numero2)));
*/

// Condicional IF
// Ejercicio 1
/*
let edadUsuario = Number(prompt("Introduce tu edad:"));
if (edadUsuario >= 18) { console.log("Puedes entrar"); }
else { console.log("No puedes entrar"); }
*/

// Ejercicio 2
/*
let numero = Number(prompt("Introduce un número:"));
if (numero > 0) { console.log("El número es positivo"); }
else if (numero < 0) { console.log("El número es negativo"); }
else { console.log("El número es cero"); }
*/

//Bucle while

// Ejercicio 1
/*
let Numero = Number(prompt("Introduce un número:"));
let i = 1;
while (i <= 10) { 
    console.log(i); i++; }
    */

// Ejercicio 2  
/*
let contrasena = "";
while (contrasena !== "1234") { contrasena = prompt("Introduce la contraseña:"); }
console.log("Contraseña correcta");
*/
// Bucle for

// Ejercicio 1

/*
for (let i =1 ; i <= 10; i++) { console.log(i); }
*/

// Ejercicio 2
let tablaNum = Number(prompt("¿La tabla de qué número quieres ver?: "));
for (let i = 1; i <= 10; i++) {
    console.log(tablaNum + " x " + i + " = " + (tablaNum * i));
}
const prompt = require ("prompt-sync")();

// Pedir nombre y edad, y mostrar en qué año cumplirá 100 

 //  const nombre = prompt("Ingresa tu nombre: ")
//  const edad = prompt( "Ingresa tu edad: ")
// const resultado = 100 - edad + 2025

// console.log ( nombre, ", cumpliras 100 años en el año ", resultado)




// Pedir la edad y decir si puede votar o no (16+).

 // const nombre = prompt("Ingresa tu nombre: ")
 //const edad = prompt( "Ingresa tu edad: ")
 
 //if (edad < 16){
 //   console.log(nombre, ", Usted no tiene edad para votar!")
 //} else {
 //   console.log(nombre, ", Usted si tiene edad para votar!")
 //}

 // Pedir dos números y una operación (+, -, *, /), y mostrar el resultado.

 //const numeroA = prompt("Ingrese el primer numero: ");
 //const numeroB = prompt("Ingrese el segundo numero: ");

 //const operacion = prompt("Elija una operacion entre suma (+), resta (-), multiplicacion (*) y division(/):")

 //if (operacion  == "+"){
 //const suma = numeroA + numeroB
 //console.log ("El resultado de su suma es:  ", suma)};

 //if (operacion  == "-"){
 //const resta = numeroA - numeroB
 //console.log ("El resultado de su resta es:  ", resta)};


 // Pedir 3 numeros y mostrar el promedio.

 const numeroA = Number(prompt("Ingrese el primer numero: "));
 const numeroB = Number(prompt("Ingrese el segundo numero: "));
 const numeroC = Number(prompt("Ingrese el tercer numero: "));

 const resultado = (numeroA + numeroB + numeroC) / 3

 console.log ("El promedio de tus tres numeros es: ", resultado)
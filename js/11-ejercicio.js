//Añadir al ejercicio anterior que nos diga por cuál de los cuatro es divisible (hay que decir todos por los que es divisible)
const numero = parseInt(prompt("Ingresa un número"));
let divisible = false;  
let mensaje = "El número " + numero + " es divisible por: ";

if (numero % 2 === 0) { 
    mensaje += "2 ";
    divisible = true;
}   
if (numero % 3 === 0) {
    mensaje += "3 ";
    divisible = true;
}
if (numero % 5 === 0) {
    mensaje += "5 ";
    divisible = true;
}
if (numero % 7 === 0) {
    mensaje += "7 ";
    divisible = true;
}       
if (divisible) {
    document.writeln(mensaje);
}   
else {
    document.writeln("El número " + numero + " no es divisible por 2, 3, 5 o 7");
}   

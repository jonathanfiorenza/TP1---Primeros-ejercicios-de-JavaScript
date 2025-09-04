/*Escribe un programa que pida dos números y escriba en la pantalla cual es el mayor.*/
const n1 = parseInt(prompt("Por favor, ingresa el primer número:"));
const n2 = parseInt(prompt("Por favor, ingresa el segundo número:"));
if (n1 > n2) {
    document.writeln("El número mayor es: " + n1);
} else if (n2 > n1) {
    document.writeln("El número mayor es: " + n2);
} else {
    document.writeln("Ambos números son iguales.");
}
/*Escribe un programa que pida 3 números y escriba en la pantalla el mayor de los tres.*/

const n1 = prompt("Escribe un número");
const n2 = prompt("Escribe otro número");
const n3 = prompt("Escribe otro número");
if (n1 > n2 && n1 > n3) {
document.writeln(n1);
} else if (n2 > n3) {
document.writeln(n2);
} else {
document.writeln(n3);
}  
//&& (Operador "Y")
// ||(Operador "O")
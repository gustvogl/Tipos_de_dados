//2.1.7 Conversion to Number
//16. Converta as strings "123", "123.45" "abc e "e" para números e exiba os resultados.

let stringInteira = "123";
let stringDecimal = "123.45";
let stringTexto = "abc";
let stringLetra = "e";

//17. Use a função parseInt e parseFloat para converter strings e explique as diferenças.

let numeroInteiro = parseInt(stringInteira);
let numeroDecimal = parseFloat(stringDecimal);
let numeroTexto = parseInt(stringTexto);
let numeroLetra = parseInt(stringLetra);

console.log("Número inteiro:", numeroInteiro);
console.log("Número decimal:", numeroDecimal);
console.log("Número texto:", numeroTexto);
console.log("Número letra:", numeroLetra);
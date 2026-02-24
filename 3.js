//2.1.3 Primitive data types**

//7. Liste os tipos primitivos do JavaScript em um array e exiba seus valores usando `console.log()`.

let tiposPrimitivos = [ "string", "number", "boolean", "undefined", "symbol", "bigint", "null" ];
console.log("Tipos primitivos do JavaScript:", tiposPrimitivos);

//8. Declare uma variável para cada tipo primitivo e exiba seus valores.
let minhaString = "Cristiano Ronaldo";
let meuNumero = 7;
let meuBooleano = true;
let meuUndefined;
let meuSymbol = Symbol("meu simbolo");
let meuBigInt = 1234567890123456789012345678901234567890n;
let meuNull = null;

console.log("Valor da string:", minhaString);
console.log("Valor do número:", meuNumero);
console.log("Valor do booleano:", meuBooleano);
console.log("Valor do undefined:", meuUndefined);
console.log("Valor do symbol:", meuSymbol);
console.log("Valor do BigInt:", meuBigInt);
console.log("Valor do null:", meuNull);

//9. Verifique se uma variável contém um valor do tipo `Symbol` usando `typeof`.
console.log("Tipo da variável symbol:", typeof meuSymbol);
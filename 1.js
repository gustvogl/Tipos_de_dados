//2.1.1 Data types and type conversions**

//1. Declare três variáveis: uma string, um número e um booleano. Exiba seus valores e tipos no console.

let minhaString = "Cristiano Ronaldo";
let meuNumero = 7;
let meuBooleano = true;

console.log("Valor da string:", minhaString);
console.log("Tipo da string:", typeof minhaString);

console.log("Valor do número:", meuNumero);
console.log("Tipo do número:", typeof meuNumero);

console.log("Valor do booleano:", meuBooleano);
console.log("Tipo do booleano:", typeof meuBooleano);

//2. Converta um número em uma string e exiba o resultado e seu tipo.

let numeroParaString = meuNumero.toString();
console.log("Número convertido para string:", numeroParaString);
console.log("Tipo do número convertido:", typeof numeroParaString);

//3. Converta uma string numérica em um número e exiba o resultado e seu tipo.

let stringNumerica = "07";
let stringParaNumero = Number(stringNumerica);
console.log("String numérica convertida para número:", stringParaNumero);
console.log("Tipo da string numérica convertida:", typeof stringParaNumero);
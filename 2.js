//2.1.2 The typeof operator**

//4. Declare uma variável com um valor `null` e outra com `undefined`. Use `typeof` para verificar seus tipos.

let variavelNull = null;
let variavelUndefined;

console.log("Tipo da variável null:", typeof variavelNull);
console.log("Tipo da variável undefined:", typeof variavelUndefined);

//5. Crie um objeto e um array. Use `typeof` para exibir seus tipos e compare os resultados.

let meuObjeto = { nome: "Cristiano Ronaldo", idade: 36 };
let meuArray = [1, 2, 3, 4, 5];

console.log("Tipo do objeto:", typeof meuObjeto);
console.log("Tipo do array:", typeof meuArray);

//6. Declare uma variável com um valor `BigInt`. Use `typeof` para verificar seu tipo.

let meuBigInt = 1234567890123456789012345678901234567890n;
console.log("Tipo do BigInt:", typeof meuBigInt);
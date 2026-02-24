//2.1.4 Type conversions**

//10. Converta um `boolean` em um número e exiba o resultado e seu tipo.

let meuBooleano = true;
let booleanParaNumero = Number(meuBooleano);
console.log("Boolean convertido para número:", booleanParaNumero);
console.log("Tipo do boolean convertido:", typeof booleanParaNumero);

//11. Converta `null` para um número e exiba o resultado e seu tipo.

let meuNull = null;
let nullParaNumero = Number(meuNull);
console.log("Null convertido para número:", nullParaNumero);
console.log("Tipo do null convertido:", typeof nullParaNumero);

//12. Converta `undefined` para um número e exiba o resultado e seu tipo.

let meuUndefined;
let undefinedParaNumero = Number(meuUndefined);
console.log("Undefined convertido para número:", undefinedParaNumero);
console.log("Tipo do undefined convertido:", typeof undefinedParaNumero);
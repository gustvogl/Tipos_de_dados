//2.1.8 Conversion to Boolean
//18. Converta os valores 0, 1, "Hello", null, undefined e {} para booleanos e exiba
let valores = [0, 1, "Hello", null, undefined, {}];
valores.forEach(valor => {
    console.log(`Valor: ${valor}, Tipo: ${typeof valor}, Booleano: ${Boolean(valor)}`);
});
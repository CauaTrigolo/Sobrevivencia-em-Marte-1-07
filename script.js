let oxigenio = Number(prompt("Insira a quantidade de oxigenio em marte em (litros)"));
let pessoas = Number(prompt("Insira a quantidade de pessoas em marte"));
const consumoDiario = 15; // litros por pessoa

let consumoBase = pessoas * consumoDiario;
let dias = oxigenio / consumoBase;

alert(`Relatorio de Marte : Restam ${dias.toFixed(0)} dias de oxigenio!`);

alert("Oi");

//CLASSIFICADOR NIVEL DE HEROIS
//declarar a variável xp (experiência) e atribuir um valor numérico a ela
let xp = 10001

let nivel= ""
//utilizar a estrutura condicional if-else para classificar o nível do herói com base no valor de xp

if (xp < 1000) {
    nivel = "Ferro"

} else if (xp >= 1001 && xp <= 2000) {
    nivel = "Bronze"

} else if (xp >= 2001 && xp <= 5000) {
    nivel = "Prata"

} else if (xp >= 5001 && xp <= 7000) {
    nivel = "Ouro"

} else if (xp >= 7001 && xp <= 8000) {
    nivel = "Platina"
    
} else if (xp >= 8001 && xp <= 9000) {
    nivel = "Ascendente"

} else if (xp >= 9001 && xp <= 10000) {
    nivel = "Imortal"

} else {xp>10001
    nivel = "Radiante"
}

 //imprimir a classificação do herói no console
 
 console.log("O nível do herói é: " + nivel)

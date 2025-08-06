/************************************************************
 * Objetivo: Arquivo responsavel por calcular os juros compostos do produto
 * Autor: Eduardo Feitosa
 * Data: 05/08/2025
 * Versão: 1.0
 ***********************************************************/

//Função para calcular os juros compostos
function calcularJuros(valor1, valor2, valor3, valor4){
    let capital = Number(valor1)
    let jurosAnual = Number(valor2) / 100
    let numeroJuros = Number(valor3)
    let tempo = Number(valor4)

    let jurosCompostos = capital * Math.pow((1 + jurosAnual / numeroJuros), (numeroJuros * tempo))
    return Number(jurosCompostos).toFixed(2)
}

//Tornando a função public para chamar ela em outro lugar
module.exports = {
    calcularJuros
}


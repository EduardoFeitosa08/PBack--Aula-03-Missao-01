/************************************************************
 * Objetivo: Arquivo responsavel por construir a mensagem de agradecimento pela compra
 * Autor: Eduardo Feitosa
 * Data: 05/08/2025
 * Versão: 1.0
 ***********************************************************/

//Função para construir a mensagem de agradecimento
function mensagemObrigado(valor1, valor2, valor3, valor4, valor5){
    const nomeEmpresa = 'Viva Moda'
    let nome = String(valor1)
    let produto = String(valor2)
    let preco = Number(valor3).toFixed(2)
    let parcelas = Number(valor4)
    let montante = Number(valor5)

    let mensagem = `*************************** ${nomeEmpresa} ******************************* \n
    Muito obrigado por realizar a sua compra conosco Sr(a) ${nome}.\n
    A compra do produto ${produto}, tem um valor de: R$ ${preco}.\n
    A sua compra será parcelada em ${parcelas} vezes e o Sr(a) pagará: R$ ${montante}\n
    Muito obrigado por escolher a ${nomeEmpresa}.\n*********************************************************************`

    return mensagem
}

//Tornando a função public para chamar ela em outro lugar
module.exports = {
    mensagemObrigado
}
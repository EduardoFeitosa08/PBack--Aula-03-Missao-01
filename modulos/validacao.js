/************************************************************
 * Objetivo: Arquivo responsavel por validar os dados recebidos
 * Autor: Eduardo Feitosa
 * Data: 05/08/2025
 * Versão: 1.0
 ***********************************************************/

const MESSAGE_ERROR_EMPTY           = 'ERRO: Não foi possivel calcular os juros, pois existem campos que não foram preenchidos.'
const MESSAGE_ERROR_NAN             = 'ERRO: Não foi possivel processar o calculo dos juros com caracteres.'
const MESSAGE_ERROR_NEGATIVE_NUMBER = 'ERRO: Não foi possivel calcular os juros, porque foi digitado números negativos'

//Função para validação dos dados da compra
function validarDados(valor1, valor2, valor3, valor4, valor5, valor6){
    let nomeCliente = valor1
    let nomeProduto = valor2
    let precoProduto = valor3
    let taxaJuros = valor4
    let numeroDeParcelas = valor5
    let tempoDePagar = valor6

    //Validação para entrada de dados vazia
    if (nomeCliente == '' || nomeProduto == '' || precoProduto == '' || 
        taxaJuros == '' || numeroDeParcelas == '' || tempoDePagar == '') {

        console.log(MESSAGE_ERROR_EMPTY)
    
    //Validação para bloquear a entrada de letras
    }else if(isNaN(precoProduto) || isNaN(taxaJuros) || isNaN(numeroDeParcelas) || isNaN(tempoDePagar)){
        console.log(MESSAGE_ERROR_NAN)

    //Validação para bloquear números negativos
    }else if(precoProduto < 0 || taxaJuros < 0 || numeroDeParcelas < 0 || tempoDePagar < 0){

        console.log(MESSAGE_ERROR_NEGATIVE_NUMBER)
    }else{
        return true
    }
}

//Tornando a função public para chamar ela em outro lugar
module.exports = {
    validarDados
}
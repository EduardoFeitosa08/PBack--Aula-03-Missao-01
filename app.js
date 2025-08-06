/************************************************************
 * Objetivo: Desenvolver um app de calculo de juros compostos
 * Autor: Eduardo Feitosa
 * Data: 05/08/2025
 * Versão: 1.0
 ***********************************************************/

//Criando as mensagens de erro
const MESSAGE_ERROR_EMPTY           = 'ERRO: Não foi possivel calcular os juros, pois existem campos que não foram preenchidos.'
const MESSAGE_ERROR_NAN             = 'ERRO: Não foi possivel processar o calculo dos juros com caracteres.'
const MESSAGE_ERROR_NEGATIVE_NUMBER = 'ERRO: Não foi possivel calcular os juros, porque foi digitado números negativos'
const MESSAGE_ERROR_CALCULATION     = 'ERRO: Não foi possivel realizar o calculo'

const jurosProduto = require('./modulos/juros.js')
const mensagemFinal = require('./modulos/mensagem.js')
const validacaoDados = require('./modulos/validacao.js')

//Importando a biblioteca para permitir a entrada de dados pelo terminal
var readline = require('readline')

//Criando a interface de entrada e saida de dados no terminal
var entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

//Entrada de dados do nome do cliente
entradaDeDados.question('Digite o nome do cliente: ', function(cliente){
    let nomeCliente = String(cliente)

    //Entrada de dados do nome do produto
    entradaDeDados.question('Digite o nome do produto: ', function(produto){
        let nomeProduto = produto

        //Entrada de dados do preço do produto
        entradaDeDados.question('Digite o preço do produto: ', function(preco){
            let precoProduto = preco

            //Entrada de dados da taxa
            entradaDeDados.question('Digite a taxa de juros: ', function(taxa){
                let taxaJuros = taxa

                //Entrada de dados do numero de parcelas
                entradaDeDados.question('Digite o número de parcelas: ', function(parcelas){
                    let numeroDeParcelas = parcelas

                    //Entrada de dados do tempo para pagar
                    entradaDeDados.question('Digite o tempo em anos: ', function(tempo){
                        let tempoDePagar = tempo

                        if(validacaoDados.validarDados(nomeCliente, nomeProduto, precoProduto, taxaJuros, numeroDeParcelas, tempoDePagar) == true){
                            //Chamando a função para calcular os juros da compra
                            let montante = jurosProduto.calcularJuros(preco, taxa, parcelas, tempo)
                            console.log(mensagemFinal.mensagemObrigado(nomeCliente, nomeProduto, precoProduto, numeroDeParcelas, montante));
                        }else{
                            console.log(MESSAGE_ERROR_CALCULATION)
                        }

                        
                        
                    })
                })
            })
        })
    })
})
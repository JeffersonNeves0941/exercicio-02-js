const readline = require("readline")

const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

entradaDeDados.question("Digite o primeiro valor: ", function (valor1) {
    let primeiroValor = valor1


    entradaDeDados.question("Digite o segundo valor valor: ", function (valor2) {
        let segundoValor = valor2

        entradaDeDados.question("Qual a operação você quer fazer: somar , subtrair, multiplicar ou dividir? ", function (escolha) {
            let operador = escolha
        
        let validarEntrada = require("./modulo/validar.js")
        let retorno = validarEntrada.validarEntrada(primeiroValor, segundoValor, operador)


       let fazerCalculo = require("./modulo/calcular.js")
       let calculo = fazerCalculo.fazerCalculo(primeiroValor, segundoValor, operador)
        

       let mostrarCalculo 
       console.log("O seu resultado da operação " + operador + " é: " + calculo)
    })

    })
})
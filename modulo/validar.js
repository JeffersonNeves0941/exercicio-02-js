function validarEntrada(valor1, valor2, operador) {
    if (valor1 == "" || valor2 == "" || operador == ""|| isNaN(valor1) || isNaN(valor2)){
        return false
    }else{
        return true
    }

}

module.exports ={
    validarEntrada
}
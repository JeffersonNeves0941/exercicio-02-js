function fazerCalculo (valor1, valor2, operador){
    if(operador == "somar"){
        let soma = Number(valor1) + Number(valor2)
        return soma.toFixed(2)     
    }else if(operador == "subtrair"){
        let subtrair = Number(valor1) - Number(valor2)
        return subtrair .toFixed(2)  
    }else if(operador =="multiplicar"){
        let multiplicar = Number(valor1) * Number(valor2)
        return multiplicar.toFixed(2)
    }else if(operador =="dividir"){
        let dividir = Number(valor1) / Number(valor2)
        return dividir.toFixed(2)
        }else{
        console.log("Operador invalido")
        return false
    }


}
module.exports ={
    fazerCalculo
}


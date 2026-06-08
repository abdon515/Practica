function convertir(){

    let baseOrigen = parseInt(document.getElementById("baseOrigen").value);
    let numero = document.getElementById("numero").value.trim();
    let baseDestino = parseInt(document.getElementById("baseDestino").value);

    let resultado = document.getElementById("resultado");

    if(
        isNaN(baseOrigen) ||
        isNaN(baseDestino) ||
        numero === ""
    ){
        resultado.innerHTML = "Complete todos los campos";
        return;
    }

    if(baseOrigen < 2 || baseOrigen > 36){
        resultado.innerHTML = "Base origen inválida";
        return;
    }

    if(baseDestino < 2 || baseDestino > 36){
        resultado.innerHTML = "Base destino inválida";
        return;
    }

    try{

        let decimal = parseInt(numero, baseOrigen);

        if(isNaN(decimal)){
            resultado.innerHTML = "Número inválido";
            return;
        }

        let convertido = decimal.toString(baseDestino).toUpperCase();

        resultado.innerHTML = convertido;

    }
    catch(error){
        resultado.innerHTML = "Error en la conversión";
    }
}
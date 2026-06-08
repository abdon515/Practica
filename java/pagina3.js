function verificarCampos(){

    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let edad = document.getElementById("edad").value;
    let correo = document.getElementById("correo").value;

    let mensaje = document.getElementById("mensaje");

    if(nombre === "" || apellido === "" || edad === "" || correo === ""){
        mensaje.innerHTML = " Todos los campos deben estar llenos";
        mensaje.style.color = "red";
    }
    else{
        mensaje.innerHTML = "✓ Formulario completo";
        mensaje.style.color = "green";
    }
}
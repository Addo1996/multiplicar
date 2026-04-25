function generarTablas(){
    let contenedor = document.getElementById("contenedorTabla");
    let contenido = "";

    let numero = Number(document.getElementById("txtNumero").value);

    if(numero <= 0){
        contenedor.innerHTML = "<h2>Ingrese un número válido</h2>";
        return;
    }

    for(let i = 1; i <= 10; i++){
        contenido = contenido + "<div class='fila'>"
        + numero + " x " + i + " = " + (numero * i)
        + "</div>";
    }

    contenedor.innerHTML = contenido;
}
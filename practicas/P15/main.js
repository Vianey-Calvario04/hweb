var form = document.getElementById('formulario');
var mensaje1 = '';
var mensaje2 = '';

function validar_nombre() {
    let entrada = document.getElementById("fname").value;
    let sinErrores = true;

    if (entrada.trim() === "") {
        mensaje1 = "El campo de nombre no puede estar vacío.";
        sinErrores = false;
    }

    return sinErrores;
}

function validar_apellido() {
    let entrada = document.getElementById("lname").value;
    let sinErrores = true;

    if (entrada.trim() === "") {
        mensaje2 = "El campo de apellido no puede estar vacío.";
        sinErrores = false;
    }

    return sinErrores;
}

form.addEventListener('submit', function(event) {
    // Prevenir el envío por defecto para hacer las validaciones primero
    event.preventDefault();
    let hayErrores = false;

    if( !validar_nombre() ) {
        let div1 = document.getElementById("res1");
        div1.innerHTML = '<span>'+mensaje1+'</span>';
        hayErrores = true;
    }
    
    if( !validar_apellido() ) {
        let div1 = document.getElementById("res2");
        div2.innerHTML = '<span>'+mensaje2+'</span>';
        hayErrores = true;
    }

    if( !hayErrores ) {
        this.submit();
    }
});
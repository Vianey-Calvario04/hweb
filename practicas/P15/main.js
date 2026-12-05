const form = document.getElementById('formulario');
const divErrores = document.getElementById('errores');

function agregar(lista, mensaje) {
  if (mensaje) lista.push(mensaje);
}

form.addEventListener('submit', function (event) {
  event.preventDefault();          // detiene el envío para validar primero
  let errores = [];

  // ===== VALIDACIONES (se agregan una por inciso) =====

  if (errores.length > 0) {
    divErrores.innerHTML = '<p>Corrige lo siguiente:</p><ul><li>' +
                           errores.join('</li><li>') + '</li></ul>';
  } else {
    divErrores.innerHTML = '';
    form.submit();
  }
});
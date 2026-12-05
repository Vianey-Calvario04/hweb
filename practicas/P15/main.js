console.log('validacion.js cargado');   // bórralo cuando funcione

const form = document.getElementById('formulario');
const divErrores = document.getElementById('errores');

function agregar(lista, mensaje) {
  if (mensaje) lista.push(mensaje);
}

function validarNombre() {
  let valor = document.getElementById('name').value.trim();
  if (valor === '') return 'El nombre no puede estar vacío.';
  if (valor.length > 100) return 'El nombre admite máximo 100 caracteres.';
  return '';
}

form.addEventListener('submit', function (event) {
  event.preventDefault();               // detiene el envío para validar primero
  console.log('submit interceptado');   // bórralo cuando funcione

  let errores = [];

  agregar(errores, validarNombre());

  if (errores.length > 0) {
    divErrores.innerHTML = '<p>Corrige lo siguiente:</p><ul><li>' +
                           errores.join('</li><li>') + '</li></ul>';
  } else {
    divErrores.innerHTML = '';
    form.submit();
  }
});
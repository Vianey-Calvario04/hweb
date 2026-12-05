const form = document.getElementById('formulario');
const divErrores = document.getElementById('errores');

// ---------- Validaciones: devuelven '' si está bien, o el mensaje de error ----------
function validarNombre() {
  let valor = document.getElementById('name').value.trim();
  if (valor === '') return 'El nombre no puede estar vacío.';
  if (valor.length > 100) return 'El nombre admite máximo 100 caracteres.';
  return '';
}

function validarEmail() {
  let valor = document.getElementById('email').value.trim();
  if (valor === '') return 'El e-mail no puede estar vacío.';
  if (valor.length > 50) return 'El e-mail admite máximo 50 caracteres.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) return 'El e-mail no tiene un formato válido.';
  return '';
}

function validarTelefono() {
  let valor = document.getElementById('phone').value.trim();
  if (valor === '') return 'El teléfono no puede estar vacío.';
  if (!/^\d{10}$/.test(valor)) return 'El teléfono debe tener exactamente 10 dígitos numéricos.';
  return '';
}

function validarHistoria() {
  let valor = document.getElementById('story').value;
  if (valor.length > 250) return 'La historia admite máximo 250 caracteres (llevas ' + valor.length + ').';
  return '';
}

function validarColor() {
  let elegido = document.querySelector('input[name="color"]:checked');
  return elegido ? '' : 'Debes seleccionar un color.';
}

function validarCaracteristicas() {
  let marcadas = document.querySelectorAll('input[name="features[]"]:checked');
  return marcadas.length > 0 ? '' : 'Selecciona al menos una característica.';
}

function validarTalla() {
  let valor = document.getElementById('size').value;
  return valor === '' ? 'Selecciona una talla.' : '';
}

// ---------- Campo -> función -> div donde se muestra su error ----------
const campos = [
  { id: 'name',  validar: validarNombre,          div: 'error-name' },
  { id: 'email', validar: validarEmail,           div: 'error-email' },
  { id: 'phone', validar: validarTelefono,        div: 'error-phone' },
  { id: 'story', validar: validarHistoria,        div: 'error-story' },
  { id: null,    validar: validarColor,           div: 'error-color' },
  { id: null,    validar: validarCaracteristicas, div: 'error-features' },
  { id: 'size',  validar: validarTalla,           div: 'error-size' }
];

function mostrarError(idDiv, mensaje) {
  document.getElementById(idDiv).innerHTML = mensaje ? '<span>' + mensaje + '</span>' : '';
}

// ---------- Envío del formulario ----------
form.addEventListener('submit', function (event) {
  event.preventDefault();            // detiene el envío para validar primero

  let errores = [];

  campos.forEach(function (campo) {
    let mensaje = campo.validar();
    mostrarError(campo.div, mensaje);
    if (mensaje) errores.push(mensaje);
  });

  if (errores.length > 0) {
    divErrores.innerHTML = '<p>Corrige lo siguiente:</p><ul><li>' +
                           errores.join('</li><li>') + '</li></ul>';
  } else {
    divErrores.innerHTML = '';
    form.submit();
  }
});

// ---------- Eventos blur y focus ----------
campos.forEach(function (campo) {
  if (!campo.id) return;
  let input = document.getElementById(campo.id);

  input.addEventListener('blur',  function () { mostrarError(campo.div, campo.validar()); });
  input.addEventListener('focus', function () { mostrarError(campo.div, ''); });
});

// ---------- Limpiar mensajes al resetear ----------
form.addEventListener('reset', function () {
  document.querySelectorAll('.error').forEach(function (d) { d.innerHTML = ''; });
  divErrores.innerHTML = '';
});
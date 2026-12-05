const form = document.getElementById('formulario');
const divErrores = document.getElementById('errores');

function agregar(lista, mensaje) {
  if (mensaje) lista.push(mensaje);
}

// ===== Inciso a: Nombre =====
function validarNombre() {
  let valor = document.getElementById('name').value.trim();
  if (valor === '') return 'El nombre no puede estar vacío.';
  if (valor.length > 100) return 'El nombre admite máximo 100 caracteres.';
  return '';
}

// ===== Inciso b: E-mail =====
function validarEmail() {
  let valor = document.getElementById('email').value.trim();
  if (valor === '') return 'El e-mail no puede estar vacío.';
  if (valor.length > 50) return 'El e-mail admite máximo 50 caracteres.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) return 'El e-mail no tiene un formato válido.';
  return '';
}

// ===== Inciso c: Número telefónico =====
function validarTelefono() {
  let valor = document.getElementById('phone').value.trim();
  if (valor === '') return 'El teléfono no puede estar vacío.';
  if (!/^\d{10}$/.test(valor)) return 'El teléfono debe tener exactamente 10 dígitos numéricos.';
  return '';
}

// ===== Inciso d: Mis tenis son tan feos porque... (opcional) =====
function validarHistoria() {
  let valor = document.getElementById('story').value;
  if (valor.length > 250) return 'La historia admite máximo 250 caracteres (llevas ' + valor.length + ').';
  return '';
}

// ===== Inciso e: Color =====
function validarColor() {
  let elegido = document.querySelector('input[name="color"]:checked');
  return elegido ? '' : 'Debes seleccionar un color.';
}

// ===== Inciso f: Características =====
function validarCaracteristicas() {
  let marcadas = document.querySelectorAll('input[name="features[]"]:checked');
  return marcadas.length > 0 ? '' : 'Selecciona al menos una característica.';
}

// ===== Inciso g: Talla =====
function validarTalla() {
  let valor = document.getElementById('size').value;
  return valor === '' ? 'Selecciona una talla.' : '';
}

// ===== Envío del formulario =====
form.addEventListener('submit', function (event) {
  event.preventDefault();   // detiene el envío para validar primero

  let errores = [];

  agregar(errores, validarNombre());           // inciso a
  agregar(errores, validarEmail());            // inciso b
  agregar(errores, validarTelefono());         // inciso c
  agregar(errores, validarHistoria());         // inciso d
  agregar(errores, validarColor());            // inciso e
  agregar(errores, validarCaracteristicas());  // inciso f
  agregar(errores, validarTalla());            // inciso g

  if (errores.length > 0) {
    divErrores.innerHTML = '<p>Corrige lo siguiente:</p><ul><li>' +
                           errores.join('</li><li>') + '</li></ul>';
  } else {
    divErrores.innerHTML = '';
    form.submit();
  }
});

// ===== Ejercicio 4: eventos blur y focus =====
function mostrarEn(idDiv, mensaje) {
  document.getElementById(idDiv).innerHTML = mensaje ? '<span>' + mensaje + '</span>' : '';
}

const camposEnVivo = [
  { id: 'name',  validar: validarNombre,   div: 'error-name' },
  { id: 'email', validar: validarEmail,    div: 'error-email' },
  { id: 'phone', validar: validarTelefono, div: 'error-phone' },
  { id: 'story', validar: validarHistoria, div: 'error-story' },
  { id: 'size',  validar: validarTalla,    div: 'error-size' }
];

camposEnVivo.forEach(function (campo) {
  let input = document.getElementById(campo.id);
  input.addEventListener('blur',  function () { mostrarEn(campo.div, campo.validar()); }); // al salir del campo
  input.addEventListener('focus', function () { mostrarEn(campo.div, ''); });              // al entrar al campo
});

// Al pulsar "Limpiar" se borran todos los mensajes
form.addEventListener('reset', function () {
  document.querySelectorAll('.error').forEach(function (d) { d.innerHTML = ''; });
  divErrores.innerHTML = '';
});
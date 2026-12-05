const form = document.getElementById('formulario');
const divErrores = document.getElementById('errores');

// ---------- Validaciones (devuelven '' si todo está bien) ----------
function validarNombre() {
  const valor = document.getElementById('name').value.trim();
  if (valor === '') return 'El nombre no puede estar vacío.';
  if (valor.length > 100) return 'El nombre admite máximo 100 caracteres.';
  return '';
}

function validarEmail() {
  const valor = document.getElementById('email').value.trim();
  if (valor === '') return 'El e-mail no puede estar vacío.';
  if (valor.length > 50) return 'El e-mail admite máximo 50 caracteres.';
  const formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formato.test(valor)) return 'El e-mail no tiene un formato válido.';
  return '';
}

function validarTelefono() {
  const valor = document.getElementById('phone').value.trim();
  if (valor === '') return 'El teléfono no puede estar vacío.';
  if (!/^\d{10}$/.test(valor)) return 'El teléfono debe tener exactamente 10 dígitos.';
  return '';
}

function validarHistoria() {
  const valor = document.getElementById('story').value;
  if (valor.length > 250) return 'La historia admite máximo 250 caracteres (llevas ' + valor.length + ').';
  return ''; // opcional: vacío es válido
}

function validarColor() {
  const elegido = document.querySelector('input[name="color"]:checked');
  return elegido ? '' : 'Debes seleccionar un color.';
}

function validarCaracteristicas() {
  const marcadas = document.querySelectorAll('input[name="features[]"]:checked');
  return marcadas.length > 0 ? '' : 'Selecciona al menos una característica.';
}

function validarTalla() {
  const valor = document.getElementById('size').value;
  return valor === '' ? 'Selecciona una talla.' : '';
}

// ---------- Mapa campo -> validación -> div de error ----------
const campos = [
  { id: 'name',     validar: validarNombre,          div: 'error-name' },
  { id: 'email',    validar: validarEmail,           div: 'error-email' },
  { id: 'phone',    validar: validarTelefono,        div: 'error-phone' },
  { id: 'story',    validar: validarHistoria,        div: 'error-story' },
  { id: null,       validar: validarColor,           div: 'error-color' },
  { id: null,       validar: validarCaracteristicas, div: 'error-features' },
  { id: 'size',     validar: validarTalla,           div: 'error-size' },
];

function mostrarError(idDiv, mensaje) {
  const div = document.getElementById(idDiv);
  div.innerHTML = mensaje ? '<span>' + mensaje + '</span>' : '';
}

// ---------- Envío ----------
form.addEventListener('submit', function (event) {
  event.preventDefault();               // detenemos el envío para validar primero
  const mensajes = [];

  campos.forEach(function (campo) {
    const mensaje = campo.validar();
    mostrarError(campo.div, mensaje);
    if (mensaje) mensajes.push(mensaje);
  });

  if (mensajes.length > 0) {
    divErrores.innerHTML = '<p>Corrige lo siguiente:</p><ul><li>' +
                           mensajes.join('</li><li>') + '</li></ul>';
    divErrores.scrollIntoView({ behavior: 'smooth' });
  } else {
    divErrores.innerHTML = '';
    form.submit();                      // sin errores: ahora sí se envía a PHP
  }
});

// ---------- Eventos blur y focus (mínimo uno, aquí usamos ambos) ----------
campos.forEach(function (campo) {
  if (!campo.id) return;
  const input = document.getElementById(campo.id);

  input.addEventListener('blur', function () {          // al salir del campo, valida
    mostrarError(campo.div, campo.validar());
  });
  input.addEventListener('focus', function () {         // al entrar, limpia su error
    mostrarError(campo.div, '');
  });
});

// Al limpiar el formulario, también se borran los mensajes
form.addEventListener('reset', function () {
  document.querySelectorAll('.error').forEach(function (d) { d.innerHTML = ''; });
  divErrores.innerHTML = '';
});
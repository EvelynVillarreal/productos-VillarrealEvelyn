const config = {"title": "Gestión de productos", "item": "producto", "field": "Nombre del producto", "num": "Cantidad", "min": 1, "max": 100, "status": "Agotado", "action": "Marcar agotado", "undo": "Restablecer disponible", "filter1": "Disponibles", "filter2": "Agotados", "initial": "Disponible"};
// Aplicación educativa: autenticación simulada y datos en memoria.
const $ = id => document.getElementById(id);
let records = [], filter = 'all';
// Actualiza el mensaje y su estado visual.
function message(text, success = false) {
  $('message').textContent = text;
  $('message').classList.toggle('success', success);
}
$('auth').addEventListener('submit', e => {
  e.preventDefault();
  if ($('user').value.trim() !== 'admin' || $('pass').value !== 'prueba123') {
    $('login-message').textContent = 'Credenciales incorrectas.'; return;
  }
  $('login-message').textContent = '';
  $('login').hidden = true; $('panel').hidden = false;
});
$('logout').onclick = () => {
  $('panel').hidden = true; $('login').hidden = false; $('auth').reset();
};
// Validación explícita, incluyendo valores límite.
$('entry').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('name').value.trim(), amount = Number($('amount').value);
  if (!name) { message('El nombre es obligatorio.'); return; }
  if (!Number.isInteger(amount) || amount < config.min || amount > config.max) {
    message(`El valor debe ser un entero entre ${config.min} y ${config.max}.`); return;
  }
  records.push({name, amount, changed:false});
  $('entry').reset(); message('Registro creado correctamente.', true); render();
});
// Renderiza solamente los registros correspondientes al filtro activo.
function render() {
  $('records').replaceChildren();
  for (const record of records) {
    if (filter === 'initial' && record.changed || filter === 'changed' && !record.changed) continue;
    const li = document.createElement('li'); li.classList.toggle('changed',record.changed);
    for (const text of [record.name, `${config.num}: ${record.amount}`, record.changed ? config.status : config.initial]) {
      const span = document.createElement('span'); span.textContent = text; li.append(span);
    }
    const change = document.createElement('button'); change.textContent = record.changed ? config.undo : config.action;
    change.onclick = () => { record.changed = !record.changed; render(); };
    const remove = document.createElement('button'); remove.textContent = 'Eliminar';
    remove.onclick = () => { records = records.filter(r => r !== record); render(); };
    li.append(change,remove); $('records').append(li);
  }
}
document.querySelectorAll('[data-filter]').forEach(button => {
  button.onclick = () => {
    filter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed',String(b === button)));
    render();
  };
});

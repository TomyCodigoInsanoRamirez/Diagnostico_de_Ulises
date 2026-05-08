'use strict';

/* ─── Catálogos ─── */
const CARRERAS = {
  ITIC: 'Ing. en TIC',
  ISW:  'Ing. en Desarrollo de Software',
  IIA:  'Ing. en Inteligencia Artificial',
  ICI:  'Ing. en Ciberseguridad',
  IGE:  'Ing. en Gestión Empresarial',
  IIN:  'Ing. Industrial',
};

const AVATAR_COLORS = [
  '#4f46e5','#0891b2','#059669','#d97706',
  '#dc2626','#7c3aed','#db2777','#0369a1',
];

/* ─── Datos iniciales (muestra) ─── */
const INITIAL_DATA = [
  { id:1, nombre:'María González López',    matricula:'20231TN001', email:'maria.gonzalez@utez.edu.mx',  carrera:'ITIC', semestre:4, promedio:9.2, status:'Activo'    },
  { id:2, nombre:'Carlos Rodríguez Martínez', matricula:'20231TN002', email:'carlos.rodriguez@utez.edu.mx', carrera:'ISW',  semestre:6, promedio:8.7, status:'Activo'    },
  { id:3, nombre:'Ana Flores Jiménez',       matricula:'20232IA003', email:'ana.flores@utez.edu.mx',       carrera:'IIA',  semestre:2, promedio:9.5, status:'Activo'    },
  { id:4, nombre:'Luis Hernández Torres',    matricula:'20231CI004', email:'luis.hernandez@utez.edu.mx',   carrera:'ICI',  semestre:8, promedio:7.8, status:'Egresado'  },
  { id:5, nombre:'Sofía Ramírez Cruz',       matricula:'20232DS005', email:'sofia.ramirez@utez.edu.mx',    carrera:'ISW',  semestre:3, promedio:8.3, status:'Activo'    },
  { id:6, nombre:'Diego Morales Vega',       matricula:'20231GE006', email:'diego.morales@utez.edu.mx',    carrera:'IGE',  semestre:5, promedio:7.1, status:'Baja temporal'},
];

/* ─── Estado ─── */
let students  = JSON.parse(localStorage.getItem('edu_students')) || INITIAL_DATA;
let editingId = null;
let deletingId = null;
let toastTimer = null;

/* ─── Persistencia ─── */
function save() {
  localStorage.setItem('edu_students', JSON.stringify(students));
}

function nextId() {
  return students.length ? Math.max(...students.map(s => s.id)) + 1 : 1;
}

/* ─── Helpers visuales ─── */
function avatarColor(name) {
  const idx = name.charCodeAt(0) % AVATAR_COLORS.length;
  return AVATAR_COLORS[idx];
}

function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

function promedioClass(p) {
  if (p === null || p === undefined || p === '') return '';
  if (p >= 9)  return 'badge-promedio-excellent';
  if (p >= 8)  return 'badge-promedio-good';
  if (p >= 7)  return 'badge-promedio-average';
  return 'badge-promedio-low';
}

function statusClass(s) {
  if (s === 'Activo')         return 'badge-activo';
  if (s === 'Baja temporal')  return 'badge-baja';
  return 'badge-egresado';
}

/* ─── Render principal ─── */
function render() {
  const search   = document.getElementById('searchInput').value.toLowerCase().trim();
  const fCarrera = document.getElementById('filterCarrera').value;
  const fSem     = document.getElementById('filterSemestre').value;

  const filtered = students.filter(s => {
    const matchSearch = !search ||
      s.nombre.toLowerCase().includes(search)    ||
      s.matricula.toLowerCase().includes(search) ||
      s.email.toLowerCase().includes(search);
    const matchCarrera = !fCarrera || s.carrera === fCarrera;
    const matchSem     = !fSem     || String(s.semestre) === fSem;
    return matchSearch && matchCarrera && matchSem;
  });

  renderStats();
  renderCarreraFilter();
  renderCards(filtered);
}

function renderStats() {
  document.getElementById('totalStudents').textContent = students.length;

  const uniqueCareers = new Set(students.map(s => s.carrera)).size;
  document.getElementById('totalCareers').textContent = uniqueCareers;

  const withGrade = students.filter(s => s.promedio !== null && s.promedio !== '' && !isNaN(s.promedio));
  const avg = withGrade.length
    ? (withGrade.reduce((a, s) => a + parseFloat(s.promedio), 0) / withGrade.length).toFixed(1)
    : '—';
  document.getElementById('avgGrade').textContent = avg;
}

function renderCarreraFilter() {
  const sel = document.getElementById('filterCarrera');
  const cur = sel.value;
  const used = [...new Set(students.map(s => s.carrera))];
  sel.innerHTML = '<option value="">Todas las carreras</option>' +
    used.map(c => `<option value="${c}" ${c === cur ? 'selected' : ''}>${CARRERAS[c] || c}</option>`).join('');
}

function renderCards(list) {
  const grid       = document.getElementById('studentsGrid');
  const emptyState = document.getElementById('emptyState');

  if (list.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }
  emptyState.classList.add('hidden');
  grid.innerHTML = list.map(cardHTML).join('');
}

function cardHTML(s) {
  const color = avatarColor(s.nombre);
  const ini   = initials(s.nombre);
  const prom  = (s.promedio !== null && s.promedio !== '' && !isNaN(s.promedio))
    ? `<span class="badge ${promedioClass(parseFloat(s.promedio))}">Promedio ${s.promedio}</span>` : '';
  const statusBadge = s.status
    ? `<span class="badge ${statusClass(s.status)}">${s.status}</span>` : '';

  return `
  <div class="student-card" data-id="${s.id}">
    <div class="card-top">
      <div class="avatar" style="background:${color}">${ini}</div>
      <div class="card-meta">
        <div class="student-name" title="${s.nombre}">${s.nombre}</div>
        <div class="student-matricula">${s.matricula}</div>
      </div>
    </div>
    <div class="card-body">
      <div class="card-detail"><span class="detail-icon">&#128231;</span><span>${s.email}</span></div>
      <div class="card-detail"><span class="detail-icon">&#127979;</span><span>${CARRERAS[s.carrera] || s.carrera}</span></div>
      <div class="card-badges">
        <span class="badge badge-semestre">Semestre ${s.semestre}</span>
        ${prom}
        ${statusBadge}
      </div>
    </div>
    <div class="card-actions">
      <button class="btn btn-edit"   onclick="openEdit(${s.id})">&#9998; Editar</button>
      <button class="btn btn-delete" onclick="openDelete(${s.id})">&#128465; Eliminar</button>
    </div>
  </div>`;
}

/* ─── Modal Crear / Editar ─── */
function openAdd() {
  editingId = null;
  document.getElementById('modalTitle').textContent = 'Nuevo Estudiante';
  document.getElementById('btnSave').textContent    = 'Guardar';
  document.getElementById('studentForm').reset();
  document.getElementById('studentId').value = '';
  clearErrors();
  document.getElementById('modal').classList.remove('hidden');
  document.getElementById('nombre').focus();
}

function openEdit(id) {
  const s = students.find(s => s.id === id);
  if (!s) return;
  editingId = id;
  document.getElementById('modalTitle').textContent      = 'Editar Estudiante';
  document.getElementById('btnSave').textContent         = 'Actualizar';
  document.getElementById('studentId').value             = s.id;
  document.getElementById('nombre').value                = s.nombre;
  document.getElementById('matricula').value             = s.matricula;
  document.getElementById('email').value                 = s.email;
  document.getElementById('carrera').value               = s.carrera;
  document.getElementById('semestre').value              = s.semestre;
  document.getElementById('promedio').value              = s.promedio ?? '';
  document.getElementById('status').value                = s.status || 'Activo';
  clearErrors();
  document.getElementById('modal').classList.remove('hidden');
  document.getElementById('nombre').focus();
}

function closeModal() {
  document.getElementById('modal').classList.add('hidden');
  document.getElementById('studentForm').reset();
  editingId = null;
}

/* ─── Modal Eliminar ─── */
function openDelete(id) {
  deletingId = id;
  const s = students.find(s => s.id === id);
  document.getElementById('deleteStudentName').textContent = s ? s.nombre : '';
  document.getElementById('deleteModal').classList.remove('hidden');
}

function closeDeleteModal() {
  document.getElementById('deleteModal').classList.add('hidden');
  deletingId = null;
}

/* ─── Validación ─── */
function clearErrors() {
  document.querySelectorAll('.field-error').forEach(el => el.textContent = '');
  document.querySelectorAll('input.invalid, select.invalid').forEach(el => el.classList.remove('invalid'));
}

function setError(fieldId, msg) {
  const el = document.getElementById(fieldId);
  const err = document.getElementById('err-' + fieldId);
  if (el)  el.classList.add('invalid');
  if (err) err.textContent = msg;
}

function validateForm() {
  clearErrors();
  let ok = true;

  const nombre    = document.getElementById('nombre').value.trim();
  const matricula = document.getElementById('matricula').value.trim();
  const email     = document.getElementById('email').value.trim();
  const carrera   = document.getElementById('carrera').value;
  const semestre  = document.getElementById('semestre').value;
  const promedio  = document.getElementById('promedio').value;

  if (!nombre) { setError('nombre', 'El nombre es obligatorio.'); ok = false; }
  else if (nombre.length < 3) { setError('nombre', 'Mínimo 3 caracteres.'); ok = false; }

  if (!matricula) { setError('matricula', 'La matrícula es obligatoria.'); ok = false; }
  else {
    const dup = students.find(s => s.matricula === matricula && s.id !== editingId);
    if (dup) { setError('matricula', 'Esa matrícula ya existe.'); ok = false; }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) { setError('email', 'El correo es obligatorio.'); ok = false; }
  else if (!emailRegex.test(email)) { setError('email', 'Formato de correo inválido.'); ok = false; }

  if (!carrera) { setError('carrera', 'Selecciona una carrera.'); ok = false; }

  if (!semestre) { setError('semestre', 'Selecciona el semestre.'); ok = false; }

  if (promedio !== '') {
    const p = parseFloat(promedio);
    if (isNaN(p) || p < 0 || p > 10) { setError('promedio', 'El promedio debe estar entre 0 y 10.'); ok = false; }
  }

  return ok;
}

/* ─── CRUD ─── */
function saveStudent(e) {
  e.preventDefault();
  if (!validateForm()) return;

  const nombre    = document.getElementById('nombre').value.trim();
  const matricula = document.getElementById('matricula').value.trim();
  const email     = document.getElementById('email').value.trim();
  const carrera   = document.getElementById('carrera').value;
  const semestre  = parseInt(document.getElementById('semestre').value);
  const promoRaw  = document.getElementById('promedio').value;
  const promedio  = promoRaw !== '' ? parseFloat(promoRaw) : null;
  const status    = document.getElementById('status').value;

  if (editingId !== null) {
    const idx = students.findIndex(s => s.id === editingId);
    students[idx] = { id: editingId, nombre, matricula, email, carrera, semestre, promedio, status };
    showToast('Estudiante actualizado correctamente.', 'success');
  } else {
    students.push({ id: nextId(), nombre, matricula, email, carrera, semestre, promedio, status });
    showToast('Estudiante registrado correctamente.', 'success');
  }

  save();
  closeModal();
  render();
}

function deleteStudent() {
  if (deletingId === null) return;
  students = students.filter(s => s.id !== deletingId);
  save();
  closeDeleteModal();
  render();
  showToast('Estudiante eliminado.', 'error');
}

/* ─── Toast ─── */
function showToast(msg, type = 'info') {
  const toast = document.getElementById('toast');
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.className   = `toast toast-${type}`;
  toastTimer = setTimeout(() => {
    toast.style.animation = 'toastOut .3s ease forwards';
    setTimeout(() => {
      toast.classList.add('hidden');
      toast.style.animation = '';
    }, 300);
  }, 3000);
}

/* ─── Eventos ─── */
document.getElementById('btnAdd').addEventListener('click', openAdd);
document.getElementById('btnCloseModal').addEventListener('click', closeModal);
document.getElementById('btnCancel').addEventListener('click', closeModal);
document.getElementById('studentForm').addEventListener('submit', saveStudent);

document.getElementById('btnCloseDelete').addEventListener('click', closeDeleteModal);
document.getElementById('btnCancelDelete').addEventListener('click', closeDeleteModal);
document.getElementById('btnConfirmDelete').addEventListener('click', deleteStudent);

document.getElementById('searchInput').addEventListener('input', render);
document.getElementById('filterCarrera').addEventListener('change', render);
document.getElementById('filterSemestre').addEventListener('change', render);

/* Cerrar modales al hacer clic en el overlay */
document.getElementById('modal').addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });
document.getElementById('deleteModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeDeleteModal(); });

/* Cerrar con Escape */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    closeDeleteModal();
  }
});

/* ─── Init ─── */
render();

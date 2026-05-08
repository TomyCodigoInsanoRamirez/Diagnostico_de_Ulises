# EduManager — Sistema de Gestión de Estudiantes

## Descripción

EduManager es una aplicación web de tipo CRUD (Create, Read, Update, Delete) que permite gestionar el registro de estudiantes de manera sencilla e intuitiva. Los datos se almacenan en el navegador mediante `localStorage`, por lo que no requiere servidor ni base de datos externa.

---

## Tecnologías utilizadas

| Tecnología | Versión | Uso |
|---|---|---|
| HTML5 | — | Estructura semántica de la interfaz |
| CSS3 | — | Diseño responsivo con variables CSS, Flexbox y Grid |
| JavaScript ES6+ | — | Lógica CRUD, validaciones y manipulación del DOM |
| Web Storage API | — | Persistencia de datos con `localStorage` |

> Sin frameworks, sin dependencias externas. Solo código nativo del navegador.

---

## Funcionalidades

### Gestión de estudiantes
- **Registrar** nuevos estudiantes con validación de campos en tiempo real.
- **Consultar** la lista de estudiantes en tarjetas visuales con información resumida.
- **Editar** cualquier registro existente manteniendo el historial de datos.
- **Eliminar** registros con confirmación previa para evitar borrados accidentales.

### Campos por estudiante
| Campo | Tipo | Obligatorio |
|---|---|---|
| Nombre completo | Texto | Sí |
| Matrícula | Texto (único) | Sí |
| Correo electrónico | Email | Sí |
| Carrera | Selección | Sí |
| Semestre | Selección (1–9) | Sí |
| Promedio | Número (0–10) | No |
| Estatus | Selección | No |

### Búsqueda y filtros
- Búsqueda en tiempo real por nombre, matrícula o correo.
- Filtro por carrera.
- Filtro por semestre.

### Estadísticas en tiempo real
- Total de estudiantes registrados.
- Número de carreras distintas.
- Promedio general del grupo.

### UX / UI
- Diseño responsivo (escritorio, tablet y móvil).
- Indicadores de color en las tarjetas (promedio y estatus).
- Avatar generado automáticamente con las iniciales del estudiante.
- Notificaciones tipo toast para retroalimentación inmediata.
- Cierre de modales con la tecla `Escape` o clic en el fondo.
- Datos de muestra precargados al primer inicio.
- Persistencia automática en `localStorage`.

---

## Instrucciones para ejecutar el proyecto

### Requisitos
- Cualquier navegador moderno (Chrome, Firefox, Edge, Safari).
- No se necesita instalar nada.

### Pasos
1. Clona o descarga el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/edu-manager.git
   ```
   O descarga el ZIP y extráelo en cualquier carpeta.

2. Abre la carpeta del proyecto. Verifica que contenga estos archivos:
   ```
   Diagnostico_de_Ulises/
   ├── index.html
   ├── style.css
   ├── app.js
   └── README.md
   ```

3. Abre `index.html` directamente en tu navegador (doble clic, o clic derecho → "Abrir con").

4. La aplicación cargará con 6 estudiantes de muestra. Puedes modificarlos, eliminarlos o agregar nuevos.

> **Nota:** Los datos se guardan automáticamente en `localStorage`. Si limpias el caché del navegador, los datos se perderán.

---

## Evidencias / Capturas de pantalla

### Vista principal — Lista de estudiantes
![Lista de estudiantes](screenshots/lista.png)

La pantalla principal muestra las estadísticas globales, los controles de búsqueda y filtrado, y las tarjetas de cada estudiante con su información resumida.

### Formulario — Registrar / Editar
![Formulario](screenshots/formulario.png)

El modal de registro permite ingresar todos los campos con validación en tiempo real. Los campos inválidos se resaltan en rojo con un mensaje descriptivo.

### Confirmación de eliminación
![Eliminar](screenshots/eliminar.png)

Antes de eliminar un registro, se muestra un diálogo de confirmación con el nombre del estudiante para evitar borrados accidentales.

### Vista móvil
![Móvil](screenshots/movil.png)

En pantallas pequeñas, la cuadrícula colapsa a una columna, los controles se apilan verticalmente y los botones del modal ocupan el ancho completo.

> Las capturas se encuentran en la carpeta `screenshots/` del repositorio.

---

## Uso de Inteligencia Artificial

**Sí se utilizó IA** durante el desarrollo de este proyecto.

Se utilizó **Claude (Anthropic)** como asistente de desarrollo para:

- **Generación del código base**: el HTML, CSS y JavaScript fueron generados y estructurados con ayuda de Claude a partir de los requerimientos del proyecto.
- **Diseño del sistema de validaciones**: Claude propuso la lógica de validación de campos (unicidad de matrícula, rango de promedio, formato de email, etc.).
- **Diseño responsivo**: la estrategia de breakpoints y el sistema de layout con CSS Grid y Flexbox fueron diseñados con apoyo de la IA.
- **Redacción de este README**: la estructura y contenido del archivo fue generada por Claude con base en los requerimientos entregados.

---

## Autor

Desarrollado como proyecto académico.  
Universidad Tecnológica del Estado de Morelos (UTEZ) — 2026.

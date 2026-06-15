# FriendTeacher - Portal Académico Unificado

Plataforma educativa interactiva construida en **React**, **Vite** y **Tailwind CSS v4** con soporte completo para base de datos e inicio de sesión con **Firebase Auth** (incluyendo proveedores de inicio de sesión único con Google y Microsoft). 

El portal divide su experiencia en roles dinámicos de acceso permitiendo la gestión tanto del Tutor (Docente) como del Apoderado (Padre de familia) de forma independiente.

---

## 🚀 Características Clave

### 🌓 Modo Oscuro y Claro Premium
Soporte completo en tiempo real para temas de pantalla clara y oscura con persistencia automática de la preferencia en `localStorage`. El botón de alternancia se encuentra disponible de forma flotante desde el Login y en la cabecera del portal.

### 🔐 Control de Roles e Inicio de Sesión
Inicio de sesión verificado con Firebase Auth. Dispone de dos perfiles fijos de acceso integrados en el pipeline de validación para demostración rápida:
*   **Padre de Familia**: `padre@friendteacher.com` con contraseña `PadreSecurePassword123!`
*   **Tutor / Docente**: `tutor@friendteacher.com` con contraseña `TutorSecurePassword123!`

---

## 📂 Módulos de la Aplicación

### 1. Panel de Control (Dashboard General)
*   **Acceso Condicional**: Presenta resúmenes ejecutivos adaptados a las tareas de cada rol (Mis asignaturas, alumnos y accesos rápidos en Bento Grid).

### 2. Gestión de Horarios (Calendario de Clases)
*   **Asignador de Clases**: Ventana de diálogo interactiva modal para programar cursos, horarios y tipos de eventos.
*   **Filtros Inteligentes**: Permite filtrar y visibilizar clases asignadas, reuniones o estados de pago.
*   **Métricas en Tiempo Real**: Resumen automático de horas semanales programadas y montos estimados.

### 3. Módulo del Padre
*   **Control Financiero**: Gestión de deuda actual (simulación de pagos con click trigger).
*   **Historial de Clases**: Lista interactiva para editar detalles académicos de cada clase utilizando modales sin recurrir a alerts.
*   **Progreso Académico**: Gráfico Bento Grid de rendimiento del estudiante.
*   **Mensajería Directa**: Conversación simulada y fluida con el Tutor a cargo.

### 4. Gestión del Tutor
*   **Calificaciones**: Modal premium **Registrar Nota** que calcula automáticamente el nivel de rendimiento del alumno a partir de notas vigentes.
*   **Reportes de Conducta**: Modal interactivo **Añadir Reporte** para añadir reportes específicos al expediente estudiantil.
*   **Selector de Alumnos**: Interfaz master-detail con chat directo al apoderado del estudiante.

---

## 🛠️ Tecnologías Utilizadas

*   **Vite** + **React**
*   **Tailwind CSS v4** (utilizando el plugin oficial `@tailwindcss/vite`)
*   **Firebase SDK** (Authentication, Google Auth Provider & Microsoft Auth Provider)
*   **Material Symbols** (Iconos modernos y dinámicos de Google)

---

## ⚙️ Configuración y Ejecución Local

1.  Instala las dependencias del proyecto:
    ```bash
    npm install
    ```
2.  Inicia el servidor de desarrollo local:
    ```bash
    npm run dev
    ```
3.  Abre el navegador en [http://localhost:5173](http://localhost:5173)

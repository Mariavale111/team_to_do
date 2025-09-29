# Gestor de Tareas Colaborativo

Esta aplicación permite que dos usuarios (Catalina y Valentina) gestionen sus tareas de manera colaborativa.  
Cada tarea indica quién la creó y se pueden agregar, editar, eliminar, marcar como completadas, buscar y filtrar.  
El proyecto está desarrollado con React + Vite y usa TailwindCSS para el diseño, JSON Server para simular el backend y Axios para consumir la API. También utiliza React Toastify para notificaciones y Context API para manejar la autenticación de usuarios.

---

## Tecnologías usadas
- React 19 + Vite
- TailwindCSS
- JSON Server (simulación de backend)
- Axios (consumo de API)
- React Toastify (notificaciones)
- Context API (estado global de autenticación)

---

## Estructura del proyecto
src/
├─ components/ # Componentes reutilizables: TodoItem, SearchInput, UserCard
├─ context/ # Contexto de autenticación: AuthContext
├─ pages/ # Páginas: Login, Dashboard
├─ App.jsx # Componente principal que alterna entre Login y Dashboard
└─ index.jsx # Punto de entrada


---

## Instalación paso a paso

1. **Clonar el repositorio:**
```bash
git clone <url-del-repo>

2. Instalar dependencias:
npm install

3. Iniciar JSON Server (simulación de backend):
npx json-server --watch db.json --port 4000

4. Ejecutar la aplicación:
npm run dev

Uso de la aplicación

Pantalla de Login:

Seleccionar usuario (Catalina o Valentina) y escribir la contraseña correspondiente:

Catalina → 1234

Valentina → 5678

Si la contraseña es correcta, se inicia sesión y se muestra el Dashboard.

Dashboard:

Agregar tarea: Escribir en el input y presionar “Añadir” o Enter.

Editar tarea: Hacer clic en el lápiz, modificar el texto y presionar el check.

Eliminar tarea: Hacer clic en el icono de la papelera.

Marcar completada: Hacer clic en el texto de la tarea.

Búsqueda dinámica: Escribir en el input de búsqueda para filtrar por autor o texto (con debounce de 300ms).

Filtros: Seleccionar entre Todas, Completadas o Pendientes.

Cerrar sesión: Hacer clic en el botón “Cerrar sesión”.

Notificaciones:

Se muestran mensajes emergentes (toasts) al iniciar sesión, cerrar sesión o en caso de error de contraseña.

Autores

Catalina Nova

Valentina Rodriguez

Notas importantes

Todas las tareas se guardan en el archivo db.json del JSON Server.

La aplicación es responsiva y se adapta a diferentes tamaños de pantalla.

Se implementa autenticación simulada usando Context API y localStorage.

La estructura del proyecto sigue buenas prácticas de React y TailwindCSS.

Cada componente está documentado y comentado para facilitar el mantenimiento y comprensión.

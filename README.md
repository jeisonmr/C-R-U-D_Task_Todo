# C-R-U-D_Task_Todo

Aplicación CRUD de tareas (Todo) desarrollada con JavaScript Vanilla, TypeScript y Vite. Permite crear, leer, actualizar y eliminar tareas, aplicando manipulación del DOM, almacenamiento de datos en localStorage y buenas prácticas de desarrollo frontend.

## Características

- ✅ Crear nuevas tareas
- ✅ Marcar tareas como completadas/pendientes
- ✅ Eliminar tareas individuales
- ✅ Eliminar todas las tareas completadas
- ✅ Filtrar tareas por estado (Todas, Pendientes, Completadas)
- ✅ Persistencia de datos en localStorage
- ✅ Contador de tareas pendientes
- ✅ Interfaz responsive con TailwindCSS

## Tecnologías

- **TypeScript** - Tipado estático para JavaScript
- **Vite** - Build tool y servidor de desarrollo
- **TailwindCSS** - Framework de CSS utility-first
- **UUID** - Generación de identificadores únicos
- **LocalStorage API** - Persistencia de datos en el navegador

## Instalación

1. Clonar el repositorio:
```bash
git clone <url-del-repositorio>
cd C-R-U-D_Task_Todo
```

2. Instalar dependencias:
```bash
npm install
```

3. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

4. Abrir el navegador en la URL mostrada (generalmente `http://localhost:5173`)

## Scripts disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Compila TypeScript y construye para producción
- `npm run preview` - Previsualiza la build de producción

## Estructura del proyecto

```
C-R-U-D_Task_Todo/
├── src/
│   ├── assets/
│   │   ├── actions/          # Lógica de acciones y renderizado
│   │   ├── components/       # Componentes HTML y templates
│   │   ├── models/          # Modelos de datos (Todo)
│   │   ├── store/           # Estado global y lógica de negocio
│   │   └── styles/          # Estilos CSS
│   ├── main.ts              # Punto de entrada de la aplicación
│   └── index.html           # HTML principal
├── public/                  # Archivos estáticos
├── package.json             # Dependencias y scripts
├── tsconfig.json            # Configuración de TypeScript
└── vite.config.ts           # Configuración de Vite
```

## Modelo del negocio

Las funciones principales del store son:

- **Estado inicial de la App** → `initStore()` - Inicializa la aplicación cargando datos del localStorage
- **Cargar los datos** → `loadStore()` - Carga los datos del localStorage al estado
- **Agregar un nuevo dato** → `addNewTodo(title)` - Agrega una nueva tarea
- **Cambiar el estado del dato** → `toggleTodo(id)` - Alterna entre completado/pendiente
- **Eliminar un dato** → `deleteTodo(id)` - Elimina una tarea específica
- **Eliminar todos los datos completados** → `deleteAllCompletedTodo()` - Elimina tareas completadas
- **Aplicar un tipo de filtro** → `setFilter(filter)` - Aplica filtro (All, Pending, Completed)
- **Obtener todos los datos** → `getTodos(filter)` - Retorna tareas según filtro
- **Actualizar contador de pendientes** → `updatePendingTodo()` - Actualiza contador de tareas pendientes

## Uso

### Agregar una tarea
1. Escribir la descripción en el campo de texto
2. Presionar `Enter` para agregar

### Marcar como completada
1. Hacer clic en el checkbox de la tarea

### Eliminar una tarea
1. Hacer clic en el botón de eliminar (×) de la tarea

### Filtrar tareas
1. Hacer clic en los filtros: "Todos", "Pendientes", "Completados"

### Eliminar completadas
1. Hacer clic en "Limpiar completados" para eliminar todas las tareas completadas

## Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.
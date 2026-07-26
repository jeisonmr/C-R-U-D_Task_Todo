# C-R-U-D_Task_Todo
Aplicación CRUD de tareas (Todo) desarrollada con JavaScript Vanilla y Vite. Permite crear, leer, actualizar y eliminar tareas, aplicando manipulación del DOM, almacenamiento de datos y buenas prácticas de desarrollo frontend. 


Modelo del negocio

- Estado inicial de la App --> initStore().
- Cargar los datos --> loadStore().
- Agregar un nuevo dato --> addNewTodo().
- Cambiar el estado del dato --> toggleTodo().
- Eliminar un dato --> deleteTodo().
- Eliminar todos los datos completados --> deteleComplete().
- Aplicar un tipo de filtro --> setFilter().
- Controlar la manupulación del tipo de filtro aplicado --> getCurrentFilter().
- Obtener todos los datos getTodos().
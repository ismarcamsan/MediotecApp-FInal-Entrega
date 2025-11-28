======================================================
PROYECTO : MEDIOTECAPP (GESTOR DE OBRAS Y USUARIOS)
======================================================

Este proyecto implementa un sistema de gestión de un catálogo de obras multimedia (Libros, Música, Películas) con autenticación basada en roles. El desarrollo se realizó en el entorno tecnológico preferido por la evaluación.

TECNOLOGÍAS UTILIZADAS:
-----------------------
1.  BACKEND (API REST): C# .NET Core 8.0
2.  FRONTEND (SPA): Angular 18 (TypeScript, SCSS)
3.  CONTROL DE VERSIONES: Git (GitHub)

---

1. CONFIGURACIÓN Y EJECUCIÓN DEL PROYECTO

### REQUISITOS PREVIOS
- Backend: .NET Core SDK (v8.0 o superior)
- Frontend: Node.js, npm, Angular CLI

### PASOS PARA INICIAR

1.  CLONAR EL REPOSITORIO:
    git clone https://github.com/ismarcamsan/MediotecApp-FInal-Entrega
    cd Medioteca.Proyecto

2.  INICIAR EL BACKEND (C#):
    cd Medioteca.API
    dotnet run
    (La API se ejecutará en http://localhost:5005)

3.  INICIAR EL FRONTEND (Angular):
    cd Medioteca.Frontend
    npm install
    ng serve --open
    (La aplicación se abrirá en http://localhost:4200)

---

2. FUNCIONALIDADES IMPLEMENTADAS

El proyecto cumple con los siguientes requisitos funcionales y no funcionales:

### 2.1. BACKEND Y DISEÑO DE DATOS

- SIMULACIÓN DE DATOS: Los datos (Obras y Usuarios) se gestionan con colecciones en memoria (RAM) dentro de los Repositorios para simular la persistencia.
- PROPUESTA DE OBRA: Endpoint POST para recibir y procesar objetos con herencia (Libro, Música, Película) desde el Frontend.
- ADMINISTRACIÓN: Endpoints para Habilitar y Deshabilitar usuarios 

### 2.2. FRONTEND Y ROL-BASED ACCESS

- AUTENTICACIÓN: Login/Logout simulado con roles.
- BÚSQUEDA: Filtrado de obras por título y tipo.
- ACCESO CONTROLADO:
    - Ruta '/admin' está protegida por un Guard para el rol 'Administrador' (ID 101).
    - Ruta '/propuesta' está protegida por un Guard para usuarios logueados ('Administrador' o 'Socio').
- USABILIDAD: La cabecera ajusta dinámicamente los botones ('Proponer Obra', 'Panel Admin') según el rol activo.

### CREDENCIALES DE PRUEBA (SIMULADAS)
- Administrador: ID 101
- Socio Registrado: ID 102 (Habilitado por defecto)
- Socio Deshabilitado: ID 103 (Requiere habilitación por Admin)

---

3. CUMPLIMIENTO Y VALORACIÓN TÉCNICA

### 3.1. PARADIGMA Y PATRONES DE DISEÑO
- POO (PROGRAMACIÓN ORIENTADA A OBJETOS):
    - HERENCIA: Implementada en el Backend (C#) con la clase base 'Obra' y las clases derivadas 'Libro', 'Musica', 'Pelicula'.
- PATRÓN REPOSITORY:
    - Se utilizan Repositorios desacoplados (IObraRepository, IUsuarioRepository) para separar la lógica de acceso a datos de los Controladores (API).
- INYECCIÓN DE DEPENDENCIAS (DI):
    - Utilizada extensivamente en el Backend (C#) para gestionar la vida útil de los servicios y repositorios, y en el Frontend (Angular) para la inyección de servicios como 'AuthService' y 'ObraService'.

### 3.2. DISEÑO DE LA BASE DE DATOS (BB.DD)
El diseño propuesto (ver sección 4) utiliza la estrategia de **Tabla Única (Single Table Inheritance)** para almacenar todas las entidades de Obra en una sola tabla, simplificando la migración futura con Entity Framework Core. Se utiliza un discriminador ('TipoObra') para diferenciar entre los subtipos.

---

4. DISEÑO DE BASE DE DATOS (ESQUEMA PROPUESTO)

Para la persistencia real, se proponen las siguientes estructuras:

- TABLA USUARIOS: (UsuarioId PK, Nombre, Rol, Habilitado)
- TABLA OBRAS: (ObraId PK, TipoObra, Titulo, Resumen, PropuestaPor FK, Isbn/Autor/Director/Artista campos condicionales NULL)
- TABLA CLAVES: (ClaveId PK, PalabraClave UNIQUE)
- TABLA OBRACLAVE: (ObraId PK/FK, ClaveId PK/FK) [Relación Muchos a Muchos]

---

5. CARENCIA PRINCIPAL Y MEJORAS REALISTAS

Si el proyecto fuera de producción, las siguientes áreas requerirían implementación inmediata:

- PERSISTENCIA REAL: Reemplazar el almacenamiento en memoria del Repositorio por una conexión a una base de datos real (ej., SQL Server) utilizando Entity Framework Core.
- SEGURIDAD REAL: Implementar la generación y validación de **JSON Web Tokens (JWT)** en el Backend para la autenticación, con hashing de contraseñas.
- VISUALIZACIÓN COMPLETA: Añadir la funcionalidad de que el Admin pueda ver, revisar y **aprobar/rechazar** las obras que han sido propuestas por los Socios, además de la función de CRUD completo (Create, Update, Delete) en el Panel de Administración.

---

6. CONTACTO Y DEMOSTRACIÓN

La URL de este repositorio se proporciona para su revisión. Estoy disponible para la demo para explicar técnicamente el desarrollo del proyecto, el análisis, el diseño, la implementación y las pruebas.
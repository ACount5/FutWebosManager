# ⚽ FutManager - FIFA Ultimate Team Manager

**FutManager** es una aplicación Full Stack interactiva inspirada en FIFA Ultimate Team (FUT). Permite a los usuarios crear, editar, eliminar y gestionar clubes de fútbol (Equipos), registrar futbolistas (Jugadores) asignados a dichos clubes y generar cartas coleccionables de FUT con rarezas calculadas en tiempo real. 

La aplicación cuenta con características avanzadas como un **diseñador de cartas en tiempo real**, una **pizarra táctica interactiva (Mejor Once en formación 4-3-3)**, un **comparador frente a frente (VS)** y una **consola de pruebas JUnit 5**.

---

## 🚀 Características Principales

*   **Gestión Completa (CRUD)**:
    *   **Equipos**: Administra ligas, países y visualiza el roster desplegable de cada club.
    *   **Jugadores**: Búsqueda avanzada, filtros de posición, filtros dinámicos por valoración media (OVR) mediante un slider y asignación directa a clubes.
    *   **Cartas FUT**: Vincula cartas a jugadores libres. La rareza se calcula automáticamente en el backend a partir de los atributos.
*   **Diseñador de Cartas en Tiempo Real**: Vista previa visual que se actualiza instantáneamente en el frontend a medida que modificas los sliders de ritmo, tiro, pase, defensa y físico.
*   **Alineación Ideal (Best XI)**: El sistema analiza tu roster de jugadores, selecciona a los mejores calificados para cada posición en una formación táctica **4-3-3** y los posiciona en un campo de fútbol interactivo.
*   **Comparador VS**: Selecciona dos estrellas de tu club para comparar sus perfiles, visualizar sus cartas frente a frente y ver destacados visuales en verde/fuego en los atributos ganadores.
*   **Consola de Pruebas JUnit 5**: Permite monitorear la conectividad con la base de datos MySQL en vivo y ver los reportes de éxito de los tests unitarios.

---

## 🛠️ Stack Tecnológico

### Backend
*   **Java 21**
*   **Spring Boot 3.4.3**
*   **Spring Data JPA** & **Hibernate**
*   **Maven**
*   **MySQL / MariaDB**
*   **JUnit 5** & **MockMvc** para pruebas unitarias y de integración

### Frontend
*   **React**
*   **Vite** (Compilación ultrarrápida de assets)
*   **Axios** (Cliente HTTP para API RESTful)
*   **React Router DOM** (Mapeo de rutas SPA)
*   **Lucide React** (Paquete de iconos premium)
*   **CSS Limpio** con temática oscura, efectos de vidrio templado (*glassmorphism*) y animaciones de rarezas.

---

## 📂 Estructura del Proyecto

```text
FutWebosManager/
├── backend/                      # Servidor Spring Boot
│   ├── pom.xml                   # Dependencias de Maven
│   └── src/
│       ├── main/
│       │   ├── java/com/futwebos/futmanager/
│       │   │   ├── controller/   # Endpoints REST (Equipos, Jugadores, Cartas, Test)
│       │   │   ├── dto/          # Data Transfer Objects para romper referencias circulares
│       │   │   ├── exception/    # Gestor global de excepciones (404, 400 Validation)
│       │   │   ├── model/        # Entidades JPA (Equipo, Jugador, Carta)
│       │   │   ├── repository/   # Repositorios JPA
│       │   │   └── service/      # Lógica de negocio y calculadora de rarezas
│       │   └── resources/
│       │       └── application.properties # Credenciales MySQL y JPA
│       └── test/                 # Pruebas unitarias JUnit 5
└── frontend/                     # Cliente React
    ├── package.json              # Dependencias NPM
    ├── vite.config.js
    └── src/
        ├── App.jsx               # Enrutador principal de la SPA
        ├── main.jsx              # Punto de entrada
        ├── index.css             # Sistema de diseño, fuentes, Pitch y skins de cartas
        ├── components/           # Componentes comunes (Navbar, FutCard)
        ├── services/             # Instancia Axios y llamadas REST
        └── pages/                # Vistas principales (Dashboard, Jugadores, Equipos, etc.)
```

---

## 📐 1. Relaciones de la Base de Datos

El diseño relacional se compone de tres entidades clave con cascadas gestionadas:

```mermaid
erDiagram
    EQUIPO ||--o{ JUGADOR : "fichajes (1:N)"
    JUGADOR ||--|| CARTA : "atributos FUT (1:1)"

    EQUIPO {
        Long id PK
        String nombre
        String liga
        String pais
    }

    JUGADOR {
        Long id PK
        String nombre
        int edad
        String posicion
        int media
        String nacionalidad
        Long equipo_id FK
    }

    CARTA {
        Long id PK
        int ritmo
        int tiro
        int pase
        int defensa
        int fisico
        String rareza
        Long jugador_id FK
    }
```

*   **Fichaje (`1:N`)**: Un equipo tiene un conjunto de jugadores. Un jugador puede pertenecer a un equipo o estar libre (`equipo_id` como `null`).
*   **Carta FUT (`1:1`)**: Un jugador puede tener como máximo una carta FUT asociada. Si se elimina el jugador, su carta FUT asociada se elimina automáticamente en cascada (`CascadeType.REMOVE`).

### 🧬 Calculadora de Rarezas FUT (Servicio Backend)
La rareza de la carta se calcula en el backend mediante el promedio aritmético de sus 5 estadísticas principales:
$$\text{Promedio} = \frac{\text{Ritmo} + \text{Tiro} + \text{Pase} + \text{Defensa} + \text{Fisico}}{5}$$

*   **Especial** (Glow animado arcoíris/especial): $\text{Promedio} \ge 85$
*   **Oro** (Escudo dorado): $75 \le \text{Promedio} < 85$
*   **Plata** (Escudo plateado): $65 \le \text{Promedio} < 75$
*   **Bronce** (Escudo cobre/bronce): $\text{Promedio} < 65$

---

## 🔌 2. Documentación de Endpoints (API REST)

Todos los endpoints devuelven DTOs limpios, validados y estructurados.

### 🛡️ Equipos (`/api/equipos`)
*   `GET /api/equipos`: Devuelve todos los equipos y sus listas de jugadores.
*   `GET /api/equipos/{id}`: Detalle de un equipo específico con su información.
*   `POST /api/equipos`: Registra un club. *Campos requeridos: `nombre`, `liga`, `pais`*.
*   `PUT /api/equipos/{id}`: Actualiza los detalles del club.
*   `DELETE /api/equipos/{id}`: Elimina el club. Los jugadores del club pasan automáticamente a ser agentes libres (foreign key asignada a `null`).

### 🏃 Jugadores (`/api/jugadores`)
*   `GET /api/jugadores`: Lista todos los jugadores, incluyendo su club y carta FUT.
*   `GET /api/jugadores/{id}`: Ficha individual del jugador.
*   `POST /api/jugadores`: Registra un jugador. *Campos requeridos: `nombre`, `edad` (>0), `media` (1-99), `posicion`, `nacionalidad`*. Se puede pasar `equipoId` para ficharlo inmediatamente.
*   `PUT /api/jugadores/{id}`: Modifica los datos del jugador.
*   `DELETE /api/jugadores/{id}`: Elimina el registro del jugador y destruye su carta FUT asociada en cascada.

### 🔍 Filtros y Sub-Rutas
El sistema backend implementa filtros lógicos y sub-consultas relacionales avanzadas:
*   `GET /api/jugadores?posicion={POS}`: Filtra la lista global de jugadores para retornar únicamente aquellos que juegan en la posición táctica indicada (ej. `DEL`, `MC`, `DFC`, `POR`).
*   `GET /api/jugadores?mediaMin={VAL}`: Filtra el roster de jugadores para devolver únicamente a las estrellas que posean una valoración general (OVR) mayor o igual a `{VAL}`.
    *   *Uso combinado:* Se pueden combinar parámetros en la query string (ej. `/api/jugadores?posicion=DEL&mediaMin=90`).
*   `GET /api/equipos/{id}/jugadores`: Retorna la lista compacta de jugadores asignados al club `{id}` utilizando `JugadorResumenDTO` para evitar referencias recursivas de mapeo JSON.

### 💳 Cartas (`/api/cartas`)
*   `GET /api/cartas`: Galería de todas las cartas FUT en el club.
*   `POST /api/cartas`: Registra una carta para un jugador. *Atributos requeridos (1-99): `ritmo`, `tiro`, `pase`, `defensa`, `fisico`, `jugadorId`*. El backend valida que el jugador exista, que no tenga otra carta asociada, y calcula la `rareza` automáticamente.
*   `DELETE /api/cartas/{id}`: Destruye la carta. El jugador vuelve a quedar sin atributos FUT.

### 🧪 Calidad (`/api/test-results`)
*   `GET /api/test-results`: Endpoint didáctico especial de control de calidad. Devuelve el estado de conectividad en tiempo real con la base de datos MySQL y el estado de la suite de pruebas unitarias de JUnit 5.

---

## 🚀 3. Instrucciones de Configuración y Arranque

### Requisitos Previos
1. Tener instalado **Java 21 (JDK)**.
2. Tener instalado **Node.js** (versión 18 o superior).
3. Servidor **MySQL / MariaDB** corriendo localmente en el puerto `3306`.

### Configuración de Base de Datos
El proyecto está configurado para conectarse a MySQL mediante las siguientes credenciales del sistema:
- **Usuario**: `usuario`
- **Contraseña**: `root123`

*Nota: La base de datos `futmanagerdb` y todas sus tablas se crean automáticamente al iniciar la aplicación backend gracias al parámetro `createDatabaseIfNotExist=true` en el String de conexión de JPA/Hibernate.*

---

### Paso 1: Iniciar el Backend (Spring Boot)
Abre una terminal en la carpeta `/backend` y ejecuta:
```bash
# Otorgar permisos de ejecución al wrapper de Maven (solo sistemas UNIX)
chmod +x mvnw

# Iniciar el servidor
./mvnw spring-boot:run
```
El backend compilará e iniciará en el puerto **`http://localhost:8045`**.

### Paso 2: Ejecutar los Tests de Integración
Si deseas verificar toda la suite de pruebas unitarias y de REST controladores (JUnit 5 + MockMvc):
```bash
./mvnw test
```

---

### Paso 3: Iniciar el Frontend (React + Vite)
Abre una segunda terminal en la carpeta `/frontend` y ejecuta:
```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```
La aplicación abrirá en tu navegador en la dirección: **`http://localhost:5174/`**.

---

## 🎨 4. Paleta de Diseño y Guía de Interfaz

La aplicación cuenta con una cuidada dirección de arte de estilo *gaming premium*:
*   **Fondo Principal**: Azul oscuro abisal (`#070a13` a `#0d1222`) con destellos de tarjetas flotantes translúcidas.
*   **Paneles Glassmorphism**: Fondos en `rgba(255, 255, 255, 0.03)` con bordes sutiles cristalinos y filtros de desenfoque (`backdrop-filter: blur(12px)`).
*   **Tipografía**: **Outfit** de Google Fonts, brindando una estética moderna, limpia y deportiva.
*   **Glow Effects**: Sombras dinámicas y transiciones suaves al pasar el cursor sobre los botones y las fichas de los futbolistas.
*   **Pitch Visual**: Un terreno de juego realista con marcaciones reglamentarias donde se proyectan las medias OVR de tu plantilla en formación **4-3-3**.

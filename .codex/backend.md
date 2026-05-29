# Backend

Crear API REST con Spring Boot.

## Entidades

### Jugador

Campos:

* id
* nombre
* posicion
* media

La media debe validarse entre 0 y 99.

### Equipo

Campos:

* id
* nombre
* estadio

## Endpoints mínimos

### Jugadores

* GET /api/jugadores
* GET /api/jugadores/{id}
* POST /api/jugadores
* PUT /api/jugadores/{id}
* DELETE /api/jugadores/{id}

Filtros:

* filtrar por posición
* filtrar por media mínima

### Equipos

* GET /api/equipos
* GET /api/equipos/{id}
* POST /api/equipos
* PUT /api/equipos/{id}
* DELETE /api/equipos/{id}

## Reglas

* Usar JPA/Hibernate
* Usar ResponseEntity
* Manejar errores 404
* Validar datos antes de guardar
* Mantener arquitectura por capas

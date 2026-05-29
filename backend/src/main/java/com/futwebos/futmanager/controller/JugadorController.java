package com.futwebos.futmanager.controller;

import com.futwebos.futmanager.dto.JugadorDTO;
import com.futwebos.futmanager.model.Jugador;
import com.futwebos.futmanager.service.JugadorService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jugadores")
@CrossOrigin(origins = "*")
public class JugadorController {

    private final JugadorService jugadorService;

    @Autowired
    public JugadorController(JugadorService jugadorService) {
        this.jugadorService = jugadorService;
    }

    @GetMapping
    public ResponseEntity<List<JugadorDTO>> getAllJugadores(
            @RequestParam(required = false) String posicion,
            @RequestParam(required = false) Integer mediaMin) {
        
        List<JugadorDTO> jugadores = jugadorService.getAllJugadores();
        
        if (posicion != null && !posicion.isBlank()) {
            jugadores = jugadores.stream()
                    .filter(j -> j.getPosicion().equalsIgnoreCase(posicion))
                    .collect(java.util.stream.Collectors.toList());
        }
        
        if (mediaMin != null) {
            jugadores = jugadores.stream()
                    .filter(j -> j.getMedia() >= mediaMin)
                    .collect(java.util.stream.Collectors.toList());
        }
        
        return ResponseEntity.ok(jugadores);
    }

    @GetMapping("/{id}")
    public ResponseEntity<JugadorDTO> getJugadorById(@PathVariable Long id) {
        return ResponseEntity.ok(jugadorService.getJugadorById(id));
    }

    @PostMapping
    public ResponseEntity<JugadorDTO> createJugador(@Valid @RequestBody JugadorRequest request) {
        Jugador jugador = new Jugador();
        jugador.setNombre(request.getNombre());
        jugador.setEdad(request.getEdad());
        jugador.setPosicion(request.getPosicion());
        jugador.setMedia(request.getMedia());
        jugador.setNacionalidad(request.getNacionalidad());

        JugadorDTO created = jugadorService.createJugador(jugador, request.getEquipoId());
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<JugadorDTO> updateJugador(@PathVariable Long id, @Valid @RequestBody JugadorRequest request) {
        Jugador jugadorDetails = new Jugador();
        jugadorDetails.setNombre(request.getNombre());
        jugadorDetails.setEdad(request.getEdad());
        jugadorDetails.setPosicion(request.getPosicion());
        jugadorDetails.setMedia(request.getMedia());
        jugadorDetails.setNacionalidad(request.getNacionalidad());

        JugadorDTO updated = jugadorService.updateJugador(id, jugadorDetails, request.getEquipoId());
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteJugador(@PathVariable Long id) {
        jugadorService.deleteJugador(id);
        return ResponseEntity.noContent().build();
    }

    public static class JugadorRequest {

        @NotBlank(message = "El nombre del jugador es obligatorio")
        private String nombre;

        @NotNull(message = "La edad es obligatoria")
        @Min(value = 1, message = "La edad debe ser mayor que 0")
        private Integer edad;

        @NotBlank(message = "La posición es obligatoria")
        private String posicion;

        @NotNull(message = "La media es obligatoria")
        @Min(value = 1, message = "La media debe ser como mínimo 1")
        @Max(value = 99, message = "La media debe ser como máximo 99")
        private Integer media;

        @NotBlank(message = "La nacionalidad es obligatoria")
        private String nacionalidad;

        private Long equipoId;

        public JugadorRequest() {}

        public String getNombre() {
            return nombre;
        }

        public void setNombre(String nombre) {
            this.nombre = nombre;
        }

        public Integer getEdad() {
            return edad;
        }

        public void setEdad(Integer edad) {
            this.edad = edad;
        }

        public String getPosicion() {
            return posicion;
        }

        public void setPosicion(String posicion) {
            this.posicion = posicion;
        }

        public Integer getMedia() {
            return media;
        }

        public void setMedia(Integer media) {
            this.media = media;
        }

        public String getNacionalidad() {
            return nacionalidad;
        }

        public void setNacionalidad(String nacionalidad) {
            this.nacionalidad = nacionalidad;
        }

        public Long getEquipoId() {
            return equipoId;
        }

        public void setEquipoId(Long equipoId) {
            this.equipoId = equipoId;
        }
    }
}

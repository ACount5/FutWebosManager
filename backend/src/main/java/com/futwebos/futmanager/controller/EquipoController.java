package com.futwebos.futmanager.controller;

import com.futwebos.futmanager.dto.EquipoDTO;
import com.futwebos.futmanager.model.Equipo;
import com.futwebos.futmanager.service.EquipoService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/equipos")
@CrossOrigin(origins = "*")
public class EquipoController {

    private final EquipoService equipoService;

    @Autowired
    public EquipoController(EquipoService equipoService) {
        this.equipoService = equipoService;
    }

    @GetMapping
    public ResponseEntity<List<EquipoDTO>> getAllEquipos() {
        return ResponseEntity.ok(equipoService.getAllEquipos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<EquipoDTO> getEquipoById(@PathVariable Long id) {
        return ResponseEntity.ok(equipoService.getEquipoById(id));
    }

    @GetMapping("/{id}/jugadores")
    public ResponseEntity<List<com.futwebos.futmanager.dto.EquipoDTO.JugadorResumenDTO>> getJugadoresByEquipo(@PathVariable Long id) {
        EquipoDTO equipo = equipoService.getEquipoById(id);
        return ResponseEntity.ok(equipo.getJugadores());
    }

    @PostMapping
    public ResponseEntity<EquipoDTO> createEquipo(@Valid @RequestBody Equipo equipo) {
        EquipoDTO created = equipoService.createEquipo(equipo);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EquipoDTO> updateEquipo(@PathVariable Long id, @Valid @RequestBody Equipo equipoDetails) {
        return ResponseEntity.ok(equipoService.updateEquipo(id, equipoDetails));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEquipo(@PathVariable Long id) {
        equipoService.deleteEquipo(id);
        return ResponseEntity.noContent().build();
    }
}

package com.futwebos.futmanager.controller;

import com.futwebos.futmanager.dto.CartaDTO;
import com.futwebos.futmanager.model.Carta;
import com.futwebos.futmanager.service.CartaService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cartas")
@CrossOrigin(origins = "*")
public class CartaController {

    private final CartaService cartaService;

    @Autowired
    public CartaController(CartaService cartaService) {
        this.cartaService = cartaService;
    }

    @GetMapping
    public ResponseEntity<List<CartaDTO>> getAllCartas() {
        return ResponseEntity.ok(cartaService.getAllCartas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<CartaDTO> getCartaById(@PathVariable Long id) {
        return ResponseEntity.ok(cartaService.getCartaById(id));
    }

    @PostMapping
    public ResponseEntity<CartaDTO> createCarta(@Valid @RequestBody CartaRequest request) {
        Carta carta = new Carta();
        carta.setRitmo(request.getRitmo());
        carta.setTiro(request.getTiro());
        carta.setPase(request.getPase());
        carta.setDefensa(request.getDefensa());
        carta.setFisico(request.getFisico());

        CartaDTO created = cartaService.createCarta(carta, request.getJugadorId());
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<CartaDTO> updateCarta(@PathVariable Long id, @Valid @RequestBody CartaRequest request) {
        Carta cartaDetails = new Carta();
        cartaDetails.setRitmo(request.getRitmo());
        cartaDetails.setTiro(request.getTiro());
        cartaDetails.setPase(request.getPase());
        cartaDetails.setDefensa(request.getDefensa());
        cartaDetails.setFisico(request.getFisico());

        CartaDTO updated = cartaService.updateCarta(id, cartaDetails, request.getJugadorId());
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCarta(@PathVariable Long id) {
        cartaService.deleteCarta(id);
        return ResponseEntity.noContent().build();
    }

    public static class CartaRequest {

        @NotNull(message = "El ritmo es obligatorio")
        @Min(value = 1, message = "El ritmo debe ser como mínimo 1")
        @Max(value = 99, message = "El ritmo debe ser como máximo 99")
        private Integer ritmo;

        @NotNull(message = "El tiro es obligatorio")
        @Min(value = 1, message = "El tiro debe ser como mínimo 1")
        @Max(value = 99, message = "El tiro debe ser como máximo 99")
        private Integer tiro;

        @NotNull(message = "El pase es obligatorio")
        @Min(value = 1, message = "El pase debe ser como mínimo 1")
        @Max(value = 99, message = "El pase debe ser como máximo 99")
        private Integer pase;

        @NotNull(message = "La defensa es obligatoria")
        @Min(value = 1, message = "La defensa debe ser como mínimo 1")
        @Max(value = 99, message = "La defensa debe ser como máximo 99")
        private Integer defensa;

        @NotNull(message = "El físico es obligatorio")
        @Min(value = 1, message = "El físico debe ser como mínimo 1")
        @Max(value = 99, message = "El físico debe ser como máximo 99")
        private Integer fisico;

        @NotNull(message = "El id del jugador es obligatorio")
        private Long jugadorId;

        public CartaRequest() {}

        public Integer getRitmo() {
            return ritmo;
        }

        public void setRitmo(Integer ritmo) {
            this.ritmo = ritmo;
        }

        public Integer getTiro() {
            return tiro;
        }

        public void setTiro(Integer tiro) {
            this.tiro = tiro;
        }

        public Integer getPase() {
            return pase;
        }

        public void setPase(Integer pase) {
            this.pase = pase;
        }

        public Integer getDefensa() {
            return defensa;
        }

        public void setDefensa(Integer defensa) {
            this.defensa = defensa;
        }

        public Integer getFisico() {
            return fisico;
        }

        public void setFisico(Integer fisico) {
            this.fisico = fisico;
        }

        public Long getJugadorId() {
            return jugadorId;
        }

        public void setJugadorId(Long jugadorId) {
            this.jugadorId = jugadorId;
        }
    }
}

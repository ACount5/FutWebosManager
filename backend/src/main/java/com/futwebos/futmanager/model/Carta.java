package com.futwebos.futmanager.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "cartas")
public class Carta {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String rareza;

    @NotNull(message = "El ritmo es obligatorio")
    @Min(value = 1, message = "El ritmo debe ser como mínimo 1")
    @Max(value = 99, message = "El ritmo debe ser como máximo 99")
    @Column(nullable = false)
    private Integer ritmo;

    @NotNull(message = "El tiro es obligatorio")
    @Min(value = 1, message = "El tiro debe ser como mínimo 1")
    @Max(value = 99, message = "El tiro debe ser como máximo 99")
    @Column(nullable = false)
    private Integer tiro;

    @NotNull(message = "El pase es obligatorio")
    @Min(value = 1, message = "El pase debe ser como mínimo 1")
    @Max(value = 99, message = "El pase debe ser como máximo 99")
    @Column(nullable = false)
    private Integer pase;

    @NotNull(message = "La defensa es obligatoria")
    @Min(value = 1, message = "La defensa debe ser como mínimo 1")
    @Max(value = 99, message = "La defensa debe ser como máximo 99")
    @Column(nullable = false)
    private Integer defensa;

    @NotNull(message = "El físico es obligatorio")
    @Min(value = 1, message = "El físico debe ser como mínimo 1")
    @Max(value = 99, message = "El físico debe ser como máximo 99")
    @Column(nullable = false)
    private Integer fisico;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "jugador_id", unique = true)
    private Jugador jugador;

    public Carta() {}

    public Carta(Long id, String rareza, Integer ritmo, Integer tiro, Integer pase, Integer defensa, Integer fisico) {
        this.id = id;
        this.rareza = rareza;
        this.ritmo = ritmo;
        this.tiro = tiro;
        this.pase = pase;
        this.defensa = defensa;
        this.fisico = fisico;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getRareza() {
        return rareza;
    }

    public void setRareza(String rareza) {
        this.rareza = rareza;
    }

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

    public Jugador getJugador() {
        return jugador;
    }

    public void setJugador(Jugador jugador) {
        this.jugador = jugador;
    }
}

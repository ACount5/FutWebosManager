package com.futwebos.futmanager.dto;

public class CartaDTO {
    private Long id;
    private String rareza;
    private Integer ritmo;
    private Integer tiro;
    private Integer pase;
    private Integer defensa;
    private Integer fisico;
    private Long jugadorId;
    private String jugadorNombre;
    private Integer jugadorMedia;
    private String jugadorPosicion;
    private String jugadorNacionalidad;
    private String equipoNombre;

    public CartaDTO() {}

    public CartaDTO(Long id, String rareza, Integer ritmo, Integer tiro, Integer pase, Integer defensa, Integer fisico, Long jugadorId, String jugadorNombre, Integer jugadorMedia, String jugadorPosicion, String jugadorNacionalidad, String equipoNombre) {
        this.id = id;
        this.rareza = rareza;
        this.ritmo = ritmo;
        this.tiro = tiro;
        this.pase = pase;
        this.defensa = defensa;
        this.fisico = fisico;
        this.jugadorId = jugadorId;
        this.jugadorNombre = jugadorNombre;
        this.jugadorMedia = jugadorMedia;
        this.jugadorPosicion = jugadorPosicion;
        this.jugadorNacionalidad = jugadorNacionalidad;
        this.equipoNombre = equipoNombre;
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

    public Long getJugadorId() {
        return jugadorId;
    }

    public void setJugadorId(Long jugadorId) {
        this.jugadorId = jugadorId;
    }

    public String getJugadorNombre() {
        return jugadorNombre;
    }

    public void setJugadorNombre(String jugadorNombre) {
        this.jugadorNombre = jugadorNombre;
    }

    public Integer getJugadorMedia() {
        return jugadorMedia;
    }

    public void setJugadorMedia(Integer jugadorMedia) {
        this.jugadorMedia = jugadorMedia;
    }

    public String getJugadorPosicion() {
        return jugadorPosicion;
    }

    public void setJugadorPosicion(String jugadorPosicion) {
        this.jugadorPosicion = jugadorPosicion;
    }

    public String getJugadorNacionalidad() {
        return jugadorNacionalidad;
    }

    public void setJugadorNacionalidad(String jugadorNacionalidad) {
        this.jugadorNacionalidad = jugadorNacionalidad;
    }

    public String getEquipoNombre() {
        return equipoNombre;
    }

    public void setEquipoNombre(String equipoNombre) {
        this.equipoNombre = equipoNombre;
    }
}

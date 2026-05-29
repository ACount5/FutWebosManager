package com.futwebos.futmanager.dto;

import java.util.List;

public class EquipoDTO {
    private Long id;
    private String nombre;
    private String liga;
    private String pais;
    private List<JugadorResumenDTO> jugadores;

    public EquipoDTO() {}

    public EquipoDTO(Long id, String nombre, String liga, String pais, List<JugadorResumenDTO> jugadores) {
        this.id = id;
        this.nombre = nombre;
        this.liga = liga;
        this.pais = pais;
        this.jugadores = jugadores;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getLiga() {
        return liga;
    }

    public void setLiga(String liga) {
        this.liga = liga;
    }

    public String getPais() {
        return pais;
    }

    public void setPais(String pais) {
        this.pais = pais;
    }

    public List<JugadorResumenDTO> getJugadores() {
        return jugadores;
    }

    public void setJugadores(List<JugadorResumenDTO> jugadores) {
        this.jugadores = jugadores;
    }

    public static class JugadorResumenDTO {
        private Long id;
        private String nombre;
        private Integer edad;
        private String posicion;
        private Integer media;
        private String nacionalidad;

        public JugadorResumenDTO() {}

        public JugadorResumenDTO(Long id, String nombre, Integer edad, String posicion, Integer media, String nacionalidad) {
            this.id = id;
            this.nombre = nombre;
            this.edad = edad;
            this.posicion = posicion;
            this.media = media;
            this.nacionalidad = nacionalidad;
        }

        public Long getId() {
            return id;
        }

        public void setId(Long id) {
            this.id = id;
        }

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
    }
}

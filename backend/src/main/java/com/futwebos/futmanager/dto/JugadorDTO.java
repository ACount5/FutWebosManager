package com.futwebos.futmanager.dto;

public class JugadorDTO {
    private Long id;
    private String nombre;
    private Integer edad;
    private String posicion;
    private Integer media;
    private String nacionalidad;
    private Long equipoId;
    private String equipoNombre;
    private Long cartaId;
    private CartaResumenDTO carta;

    public JugadorDTO() {}

    public JugadorDTO(Long id, String nombre, Integer edad, String posicion, Integer media, String nacionalidad, Long equipoId, String equipoNombre, Long cartaId, CartaResumenDTO carta) {
        this.id = id;
        this.nombre = nombre;
        this.edad = edad;
        this.posicion = posicion;
        this.media = media;
        this.nacionalidad = nacionalidad;
        this.equipoId = equipoId;
        this.equipoNombre = equipoNombre;
        this.cartaId = cartaId;
        this.carta = carta;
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

    public Long getEquipoId() {
        return equipoId;
    }

    public void setEquipoId(Long equipoId) {
        this.equipoId = equipoId;
    }

    public String getEquipoNombre() {
        return equipoNombre;
    }

    public void setEquipoNombre(String equipoNombre) {
        this.equipoNombre = equipoNombre;
    }

    public Long getCartaId() {
        return cartaId;
    }

    public void setCartaId(Long cartaId) {
        this.cartaId = cartaId;
    }

    public CartaResumenDTO getCarta() {
        return carta;
    }

    public void setCarta(CartaResumenDTO carta) {
        this.carta = carta;
    }

    public static class CartaResumenDTO {
        private Long id;
        private String rareza;
        private Integer ritmo;
        private Integer tiro;
        private Integer pase;
        private Integer defensa;
        private Integer fisico;

        public CartaResumenDTO() {}

        public CartaResumenDTO(Long id, String rareza, Integer ritmo, Integer tiro, Integer pase, Integer defensa, Integer fisico) {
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
    }
}

package com.futwebos.futmanager.service;

import com.futwebos.futmanager.dto.EquipoDTO;
import com.futwebos.futmanager.dto.JugadorDTO;
import com.futwebos.futmanager.model.Equipo;
import com.futwebos.futmanager.model.Jugador;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@Transactional
public class JugadorServiceTest {

    @Autowired
    private JugadorService jugadorService;

    @Autowired
    private EquipoService equipoService;

    @Test
    public void testValidacionMedia() {
        // Media limits (1-99)
        Jugador jugadorInvalidoBajo = new Jugador(null, "Test", 20, "DEL", 0, "España");
        Jugador jugadorInvalidoAlto = new Jugador(null, "Test", 20, "DEL", 100, "España");

        assertThrows(IllegalStateException.class, () -> {
            jugadorService.createJugador(jugadorInvalidoBajo, null);
        }, "Debe arrojar error si la media es menor que 1");

        assertThrows(IllegalStateException.class, () -> {
            jugadorService.createJugador(jugadorInvalidoAlto, null);
        }, "Debe arrojar error si la media es mayor que 99");

        // Valid rating
        Jugador jugadorValido = new Jugador(null, "Lionel Messi", 36, "DEL", 90, "Argentina");
        JugadorDTO created = jugadorService.createJugador(jugadorValido, null);

        assertNotNull(created);
        assertEquals(90, created.getMedia());
        assertTrue(created.getMedia() >= 1 && created.getMedia() <= 99, "La media debe estar entre 1 y 99");
    }

    @Test
    public void testAsociacionConEquipo() {
        Equipo equipo = new Equipo(null, "Real Madrid", "La Liga", "España");
        EquipoDTO equipoCreated = equipoService.createEquipo(equipo);

        Jugador jugador = new Jugador(null, "Luka Modric", 38, "CEN", 87, "Croacia");
        JugadorDTO created = jugadorService.createJugador(jugador, equipoCreated.getId());

        assertNotNull(created.getEquipoId());
        assertEquals(equipoCreated.getId(), created.getEquipoId());
        assertEquals("Real Madrid", created.getEquipoNombre());
    }

    @Test
    public void testActualizacionJugador() {
        Jugador jugador = new Jugador(null, "Jude Bellingham", 20, "CEN", 86, "Inglaterra");
        JugadorDTO created = jugadorService.createJugador(jugador, null);

        Jugador updateDetails = new Jugador(null, "Jude Bellingham", 21, "DEL", 88, "Inglaterra");
        JugadorDTO updated = jugadorService.updateJugador(created.getId(), updateDetails, null);

        assertEquals(21, updated.getEdad());
        assertEquals("DEL", updated.getPosicion());
        assertEquals(88, updated.getMedia());
    }
}

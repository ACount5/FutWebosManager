package com.futwebos.futmanager.service;

import com.futwebos.futmanager.dto.CartaDTO;
import com.futwebos.futmanager.dto.JugadorDTO;
import com.futwebos.futmanager.model.Carta;
import com.futwebos.futmanager.model.Jugador;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@Transactional
public class CartaServiceTest {

    @Autowired
    private CartaService cartaService;

    @Autowired
    private JugadorService jugadorService;

    @Test
    public void testCreacionCartaYRelacionJugador() {
        Jugador jugador = new Jugador(null, "Kylian Mbappé", 25, "DEL", 91, "Francia");
        JugadorDTO jugadorCreated = jugadorService.createJugador(jugador, null);

        Carta carta = new Carta(null, null, 97, 90, 80, 36, 78);
        CartaDTO created = cartaService.createCarta(carta, jugadorCreated.getId());

        assertNotNull(created);
        assertNotNull(created.getId());
        assertEquals(jugadorCreated.getId(), created.getJugadorId());
        assertEquals("Kylian Mbappé", created.getJugadorNombre());
    }

    @Test
    public void testCalculoDeRareza() {
        // Average stats calculation
        // Especial: >= 85 (prom = 86)
        String rarezaEspecial = cartaService.calcularRareza(90, 90, 85, 80, 85);
        assertEquals("Especial", rarezaEspecial);

        // Oro: >= 75 (prom = 77)
        String rarezaOro = cartaService.calcularRareza(80, 75, 76, 74, 80);
        assertEquals("Oro", rarezaOro);

        // Plata: >= 65 (prom = 66)
        String rarezaPlata = cartaService.calcularRareza(70, 68, 65, 60, 67);
        assertEquals("Plata", rarezaPlata);

        // Bronce: < 65 (prom = 54)
        String rarezaBronce = cartaService.calcularRareza(50, 60, 55, 45, 60);
        assertEquals("Bronce", rarezaBronce);
    }
}

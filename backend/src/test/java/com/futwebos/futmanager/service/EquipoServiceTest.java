package com.futwebos.futmanager.service;

import com.futwebos.futmanager.dto.EquipoDTO;
import com.futwebos.futmanager.model.Equipo;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@Transactional
public class EquipoServiceTest {

    @Autowired
    private EquipoService equipoService;

    @Test
    public void testCrearEquipo() {
        Equipo equipo = new Equipo(null, "Real Madrid", "La Liga", "España");
        EquipoDTO created = equipoService.createEquipo(equipo);

        assertNotNull(created, "El equipo creado no debe ser nulo");
        assertNotNull(created.getId(), "El ID del equipo creado no debe ser nulo");
        assertEquals("Real Madrid", created.getNombre());
        assertEquals("La Liga", created.getLiga());
        assertEquals("España", created.getPais());
    }

    @Test
    public void testListarEquipos() {
        Equipo equipo1 = new Equipo(null, "FC Barcelona", "La Liga", "España");
        Equipo equipo2 = new Equipo(null, "Arsenal", "Premier League", "Inglaterra");

        equipoService.createEquipo(equipo1);
        equipoService.createEquipo(equipo2);

        List<EquipoDTO> lista = equipoService.getAllEquipos();

        assertTrue(lista.size() >= 2, "La lista debe contener al menos 2 equipos");
    }

    @Test
    public void testEliminarEquipo() {
        Equipo equipo = new Equipo(null, "AC Milan", "Serie A", "Italia");
        EquipoDTO created = equipoService.createEquipo(equipo);
        Long id = created.getId();

        assertNotNull(equipoService.getEquipoById(id), "El equipo debe existir antes de ser eliminado");

        equipoService.deleteEquipo(id);

        assertThrows(RuntimeException.class, () -> {
            equipoService.getEquipoById(id);
        }, "Debería lanzar una excepción al buscar un equipo eliminado");
    }
}

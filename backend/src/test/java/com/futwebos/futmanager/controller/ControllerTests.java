package com.futwebos.futmanager.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.futwebos.futmanager.model.Equipo;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.hamcrest.Matchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
public class ControllerTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    public void testCrearEquipoExito() throws Exception {
        Equipo equipo = new Equipo(null, "Valencia CF", "La Liga", "España");

        mockMvc.perform(post("/api/equipos")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(equipo)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id", notNullValue()))
                .andExpect(jsonPath("$.nombre", is("Valencia CF")))
                .andExpect(jsonPath("$.liga", is("La Liga")))
                .andExpect(jsonPath("$.pais", is("España")));
    }

    @Test
    public void testCrearEquipoFalloValidacion() throws Exception {
        // Missing name field to trigger bean validation failure
        Equipo equipoInvalido = new Equipo(null, "", "La Liga", "España");

        mockMvc.perform(post("/api/equipos")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(equipoInvalido)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error", is("Bad Request")))
                .andExpect(jsonPath("$.errors.nombre", notNullValue()));
    }

    @Test
    public void testObtenerEquiposExito() throws Exception {
        mockMvc.perform(get("/api/equipos"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON));
    }
}

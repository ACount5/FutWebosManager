package com.futwebos.futmanager.service;

import com.futwebos.futmanager.dto.JugadorDTO;
import com.futwebos.futmanager.exception.ResourceNotFoundException;
import com.futwebos.futmanager.model.Carta;
import com.futwebos.futmanager.model.Equipo;
import com.futwebos.futmanager.model.Jugador;
import com.futwebos.futmanager.repository.EquipoRepository;
import com.futwebos.futmanager.repository.JugadorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class JugadorService {

    private final JugadorRepository jugadorRepository;
    private final EquipoRepository equipoRepository;

    @Autowired
    public JugadorService(JugadorRepository jugadorRepository, EquipoRepository equipoRepository) {
        this.jugadorRepository = jugadorRepository;
        this.equipoRepository = equipoRepository;
    }

    @Transactional(readOnly = true)
    public List<JugadorDTO> getAllJugadores() {
        return jugadorRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public JugadorDTO getJugadorById(Long id) {
        Jugador jugador = jugadorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Jugador no encontrado con id: " + id));
        return convertToDTO(jugador);
    }

    @Transactional
    public JugadorDTO createJugador(Jugador jugador, Long equipoId) {
        // Validation checks
        if (jugador.getNombre() == null || jugador.getNombre().isBlank()) {
            throw new IllegalStateException("El nombre del jugador es obligatorio");
        }
        if (jugador.getEdad() == null || jugador.getEdad() <= 0) {
            throw new IllegalStateException("La edad debe ser mayor que 0");
        }
        if (jugador.getMedia() == null || jugador.getMedia() < 1 || jugador.getMedia() > 99) {
            throw new IllegalStateException("La media debe estar entre 1 y 99");
        }

        if (equipoId != null) {
            Equipo equipo = equipoRepository.findById(equipoId)
                    .orElseThrow(() -> new ResourceNotFoundException("Equipo no encontrado con id: " + equipoId));
            jugador.setEquipo(equipo);
        }

        Jugador saved = jugadorRepository.save(jugador);
        return convertToDTO(saved);
    }

    @Transactional
    public JugadorDTO updateJugador(Long id, Jugador jugadorDetails, Long equipoId) {
        Jugador jugador = jugadorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Jugador no encontrado con id: " + id));

        // Validation checks
        if (jugadorDetails.getNombre() == null || jugadorDetails.getNombre().isBlank()) {
            throw new IllegalStateException("El nombre del jugador es obligatorio");
        }
        if (jugadorDetails.getEdad() == null || jugadorDetails.getEdad() <= 0) {
            throw new IllegalStateException("La edad debe ser mayor que 0");
        }
        if (jugadorDetails.getMedia() == null || jugadorDetails.getMedia() < 1 || jugadorDetails.getMedia() > 99) {
            throw new IllegalStateException("La media debe estar entre 1 y 99");
        }

        jugador.setNombre(jugadorDetails.getNombre());
        jugador.setEdad(jugadorDetails.getEdad());
        jugador.setPosicion(jugadorDetails.getPosicion());
        jugador.setMedia(jugadorDetails.getMedia());
        jugador.setNacionalidad(jugadorDetails.getNacionalidad());

        if (equipoId != null) {
            Equipo equipo = equipoRepository.findById(equipoId)
                    .orElseThrow(() -> new ResourceNotFoundException("Equipo no encontrado con id: " + equipoId));
            jugador.setEquipo(equipo);
        } else {
            jugador.setEquipo(null);
        }

        Jugador updated = jugadorRepository.save(jugador);
        return convertToDTO(updated);
    }

    @Transactional
    public void deleteJugador(Long id) {
        Jugador jugador = jugadorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Jugador no encontrado con id: " + id));
        jugadorRepository.delete(jugador);
    }

    public JugadorDTO convertToDTO(Jugador jugador) {
        if (jugador == null) return null;

        Long equipoId = jugador.getEquipo() != null ? jugador.getEquipo().getId() : null;
        String equipoNombre = jugador.getEquipo() != null ? jugador.getEquipo().getNombre() : null;
        Long cartaId = jugador.getCarta() != null ? jugador.getCarta().getId() : null;

        JugadorDTO.CartaResumenDTO cartaResumen = null;
        if (jugador.getCarta() != null) {
            Carta c = jugador.getCarta();
            cartaResumen = new JugadorDTO.CartaResumenDTO(
                    c.getId(),
                    c.getRareza(),
                    c.getRitmo(),
                    c.getTiro(),
                    c.getPase(),
                    c.getDefensa(),
                    c.getFisico()
            );
        }

        return new JugadorDTO(
                jugador.getId(),
                jugador.getNombre(),
                jugador.getEdad(),
                jugador.getPosicion(),
                jugador.getMedia(),
                jugador.getNacionalidad(),
                equipoId,
                equipoNombre,
                cartaId,
                cartaResumen
        );
    }
}

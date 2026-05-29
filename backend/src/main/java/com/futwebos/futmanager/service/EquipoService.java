package com.futwebos.futmanager.service;

import com.futwebos.futmanager.dto.EquipoDTO;
import com.futwebos.futmanager.exception.ResourceNotFoundException;
import com.futwebos.futmanager.model.Equipo;
import com.futwebos.futmanager.repository.EquipoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EquipoService {

    private final EquipoRepository equipoRepository;

    @Autowired
    public EquipoService(EquipoRepository equipoRepository) {
        this.equipoRepository = equipoRepository;
    }

    @Transactional(readOnly = true)
    public List<EquipoDTO> getAllEquipos() {
        return equipoRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public EquipoDTO getEquipoById(Long id) {
        Equipo equipo = equipoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipo no encontrado con id: " + id));
        return convertToDTO(equipo);
    }

    @Transactional
    public EquipoDTO createEquipo(Equipo equipo) {
        Equipo saved = equipoRepository.save(equipo);
        return convertToDTO(saved);
    }

    @Transactional
    public EquipoDTO updateEquipo(Long id, Equipo equipoDetails) {
        Equipo equipo = equipoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipo no encontrado con id: " + id));

        equipo.setNombre(equipoDetails.getNombre());
        equipo.setLiga(equipoDetails.getLiga());
        equipo.setPais(equipoDetails.getPais());

        Equipo updated = equipoRepository.save(equipo);
        return convertToDTO(updated);
    }

    @Transactional
    public void deleteEquipo(Long id) {
        Equipo equipo = equipoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipo no encontrado con id: " + id));
        equipoRepository.delete(equipo);
    }

    public EquipoDTO convertToDTO(Equipo equipo) {
        if (equipo == null) return null;

        List<EquipoDTO.JugadorResumenDTO> jugadores = equipo.getJugadores() != null 
            ? equipo.getJugadores().stream()
                .map(j -> new EquipoDTO.JugadorResumenDTO(
                        j.getId(), j.getNombre(), j.getEdad(), j.getPosicion(), j.getMedia(), j.getNacionalidad()))
                .collect(Collectors.toList())
            : List.of();

        return new EquipoDTO(
                equipo.getId(),
                equipo.getNombre(),
                equipo.getLiga(),
                equipo.getPais(),
                jugadores
        );
    }
}

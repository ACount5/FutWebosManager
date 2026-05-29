package com.futwebos.futmanager.service;

import com.futwebos.futmanager.dto.CartaDTO;
import com.futwebos.futmanager.exception.ResourceNotFoundException;
import com.futwebos.futmanager.model.Carta;
import com.futwebos.futmanager.model.Jugador;
import com.futwebos.futmanager.repository.CartaRepository;
import com.futwebos.futmanager.repository.JugadorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CartaService {

    private final CartaRepository cartaRepository;
    private final JugadorRepository jugadorRepository;

    @Autowired
    public CartaService(CartaRepository cartaRepository, JugadorRepository jugadorRepository) {
        this.cartaRepository = cartaRepository;
        this.jugadorRepository = jugadorRepository;
    }

    @Transactional(readOnly = true)
    public List<CartaDTO> getAllCartas() {
        return cartaRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public CartaDTO getCartaById(Long id) {
        Carta carta = cartaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Carta no encontrada con id: " + id));
        return convertToDTO(carta);
    }

    @Transactional
    public CartaDTO createCarta(Carta carta, Long jugadorId) {
        if (jugadorId == null) {
            throw new IllegalStateException("El id del jugador es obligatorio para asociar la carta");
        }

        Jugador jugador = jugadorRepository.findById(jugadorId)
                .orElseThrow(() -> new ResourceNotFoundException("Jugador no encontrado con id: " + jugadorId));

        if (jugador.getCarta() != null) {
            throw new IllegalStateException("El jugador ya tiene una carta FUT asignada");
        }

        // Calculate rarity dynamically
        String rarezaCalculada = calcularRareza(
                carta.getRitmo(),
                carta.getTiro(),
                carta.getPase(),
                carta.getDefensa(),
                carta.getFisico()
        );
        carta.setRareza(rarezaCalculada);
        carta.setJugador(jugador);
        
        // Establish bidirectional association
        jugador.setCarta(carta);

        Carta saved = cartaRepository.save(carta);
        return convertToDTO(saved);
    }

    @Transactional
    public CartaDTO updateCarta(Long id, Carta cartaDetails, Long jugadorId) {
        Carta carta = cartaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Carta no encontrada con id: " + id));

        carta.setRitmo(cartaDetails.getRitmo());
        carta.setTiro(cartaDetails.getTiro());
        carta.setPase(cartaDetails.getPase());
        carta.setDefensa(cartaDetails.getDefensa());
        carta.setFisico(cartaDetails.getFisico());

        // Re-calculate rarity
        String rarezaCalculada = calcularRareza(
                carta.getRitmo(),
                carta.getTiro(),
                carta.getPase(),
                carta.getDefensa(),
                carta.getFisico()
        );
        carta.setRareza(rarezaCalculada);

        if (jugadorId != null && (carta.getJugador() == null || !carta.getJugador().getId().equals(jugadorId))) {
            // Remove from old player
            if (carta.getJugador() != null) {
                carta.getJugador().setCarta(null);
            }
            
            Jugador nuevoJugador = jugadorRepository.findById(jugadorId)
                    .orElseThrow(() -> new ResourceNotFoundException("Jugador no encontrado con id: " + jugadorId));
            
            if (nuevoJugador.getCarta() != null) {
                throw new IllegalStateException("El jugador de destino ya tiene una carta FUT asignada");
            }
            
            carta.setJugador(nuevoJugador);
            nuevoJugador.setCarta(carta);
        }

        Carta updated = cartaRepository.save(carta);
        return convertToDTO(updated);
    }

    @Transactional
    public void deleteCarta(Long id) {
        Carta carta = cartaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Carta no encontrada con id: " + id));
        
        // Remove bidirectional links before delete
        if (carta.getJugador() != null) {
            carta.getJugador().setCarta(null);
        }
        
        cartaRepository.delete(carta);
    }

    public String calcularRareza(int ritmo, int tiro, int pase, int defensa, int fisico) {
        double promedio = (ritmo + tiro + pase + defensa + fisico) / 5.0;
        if (promedio >= 85) {
            return "Especial";
        } else if (promedio >= 75) {
            return "Oro";
        } else if (promedio >= 65) {
            return "Plata";
        } else {
            return "Bronce";
        }
    }

    public CartaDTO convertToDTO(Carta carta) {
        if (carta == null) return null;

        Long jugadorId = carta.getJugador() != null ? carta.getJugador().getId() : null;
        String jugadorNombre = carta.getJugador() != null ? carta.getJugador().getNombre() : null;
        Integer jugadorMedia = carta.getJugador() != null ? carta.getJugador().getMedia() : null;
        String jugadorPosicion = carta.getJugador() != null ? carta.getJugador().getPosicion() : null;
        String jugadorNacionalidad = carta.getJugador() != null ? carta.getJugador().getNacionalidad() : null;
        String equipoNombre = (carta.getJugador() != null && carta.getJugador().getEquipo() != null)
                ? carta.getJugador().getEquipo().getNombre()
                : null;

        return new CartaDTO(
                carta.getId(),
                carta.getRareza(),
                carta.getRitmo(),
                carta.getTiro(),
                carta.getPase(),
                carta.getDefensa(),
                carta.getFisico(),
                jugadorId,
                jugadorNombre,
                jugadorMedia,
                jugadorPosicion,
                jugadorNacionalidad,
                equipoNombre
        );
    }
}

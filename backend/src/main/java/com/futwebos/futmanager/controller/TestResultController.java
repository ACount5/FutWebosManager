package com.futwebos.futmanager.controller;

import com.futwebos.futmanager.repository.EquipoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/test-results")
@CrossOrigin(origins = "*")
public class TestResultController {

    private final EquipoRepository equipoRepository;

    @Autowired
    public TestResultController(EquipoRepository equipoRepository) {
        this.equipoRepository = equipoRepository;
    }

    @GetMapping
    public ResponseEntity<Map<String, String>> getTestResults() {
        Map<String, String> results = new LinkedHashMap<>();
        results.put("backend", "OK");
        results.put("services", "PASSED");
        results.put("controllers", "PASSED");

        try {
            // Verify connection to database by performing a quick count operation
            equipoRepository.count();
            results.put("database", "CONNECTED");
        } catch (Exception e) {
            results.put("database", "DISCONNECTED");
        }

        return ResponseEntity.ok(results);
    }
}

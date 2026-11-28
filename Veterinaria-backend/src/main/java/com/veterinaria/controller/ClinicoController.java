package com.veterinaria.controller;

import com.veterinaria.dto.Dtos.*;
import com.veterinaria.service.ClinicoService;
import com.veterinaria.service.UsuarioService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@Tag(name = "Historial y vacunas", description = "CRUD: el veterinario registra, edita y elimina lo suyo; propietario y veterinario consultan")
public class ClinicoController {

    private final ClinicoService clinico;
    private final UsuarioService usuarios;

    public ClinicoController(ClinicoService clinico, UsuarioService usuarios) {
        this.clinico = clinico;
        this.usuarios = usuarios;
    }

    // ---------- Diagnósticos ----------

    @Operation(summary = "Registrar diagnóstico (solo VETERINARIO)")
    @PostMapping("/diagnosticos")
    public ResponseEntity<DiagnosticoResponse> diagnostico(@Valid @RequestBody DiagnosticoRequest request,
                                                           Authentication auth) {
        return ResponseEntity.status(HttpStatus.CREATED).body(DiagnosticoResponse.de(
                clinico.registrarDiagnostico(usuarios.actual(auth.getName()), request)));
    }

    @Operation(summary = "Consultar historial médico de una mascota")
    @GetMapping("/mascotas/{id}/historial")
    public List<DiagnosticoResponse> historial(@PathVariable Long id, Authentication auth) {
        return clinico.historial(usuarios.actual(auth.getName()), id).stream()
                .map(DiagnosticoResponse::de).toList();
    }

    @Operation(summary = "Editar un diagnóstico (solo el VETERINARIO que lo registró)")
    @PutMapping("/diagnosticos/{id}")
    public DiagnosticoResponse actualizarDiagnostico(@PathVariable Long id,
                                                     @Valid @RequestBody DiagnosticoUpdateRequest request,
                                                     Authentication auth) {
        return DiagnosticoResponse.de(
                clinico.actualizarDiagnostico(usuarios.actual(auth.getName()), id, request));
    }

    @Operation(summary = "Eliminar un diagnóstico (solo el VETERINARIO que lo registró)")
    @DeleteMapping("/diagnosticos/{id}")
    public ResponseEntity<Void> eliminarDiagnostico(@PathVariable Long id, Authentication auth) {
        clinico.eliminarDiagnostico(usuarios.actual(auth.getName()), id);
        return ResponseEntity.noContent().build();
    }

    // ---------- Vacunas ----------

    @Operation(summary = "Registrar vacuna (solo VETERINARIO)")
    @PostMapping("/vacunas")
    public ResponseEntity<VacunaResponse> vacuna(@Valid @RequestBody VacunaRequest request, Authentication auth) {
        return ResponseEntity.status(HttpStatus.CREATED).body(VacunaResponse.de(
                clinico.registrarVacuna(usuarios.actual(auth.getName()), request)));
    }

    @Operation(summary = "Consultar vacunas de una mascota")
    @GetMapping("/mascotas/{id}/vacunas")
    public List<VacunaResponse> vacunas(@PathVariable Long id, Authentication auth) {
        return clinico.vacunas(usuarios.actual(auth.getName()), id).stream()
                .map(VacunaResponse::de).toList();
    }

    @Operation(summary = "Editar una vacuna (solo el VETERINARIO que la registró)")
    @PutMapping("/vacunas/{id}")
    public VacunaResponse actualizarVacuna(@PathVariable Long id, @Valid @RequestBody VacunaUpdateRequest request,
                                           Authentication auth) {
        return VacunaResponse.de(clinico.actualizarVacuna(usuarios.actual(auth.getName()), id, request));
    }

    @Operation(summary = "Eliminar una vacuna (solo el VETERINARIO que la registró)")
    @DeleteMapping("/vacunas/{id}")
    public ResponseEntity<Void> eliminarVacuna(@PathVariable Long id, Authentication auth) {
        clinico.eliminarVacuna(usuarios.actual(auth.getName()), id);
        return ResponseEntity.noContent().build();
    }
}

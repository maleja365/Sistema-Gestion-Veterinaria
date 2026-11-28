package com.veterinaria.service;

import com.veterinaria.dto.Dtos.DiagnosticoRequest;
import com.veterinaria.dto.Dtos.DiagnosticoUpdateRequest;
import com.veterinaria.dto.Dtos.VacunaRequest;
import com.veterinaria.dto.Dtos.VacunaUpdateRequest;
import com.veterinaria.exception.ApiException;
import com.veterinaria.model.Diagnostico;
import com.veterinaria.model.Mascota;
import com.veterinaria.model.Usuario;
import com.veterinaria.model.Vacuna;
import com.veterinaria.repository.DiagnosticoRepository;
import com.veterinaria.repository.VacunaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

/** Historial médico (diagnósticos) y vacunas de las mascotas: CRUD completo para el veterinario. */
@Service
public class ClinicoService {

    private final DiagnosticoRepository diagnosticos;
    private final VacunaRepository vacunas;
    private final MascotaService mascotas;

    public ClinicoService(DiagnosticoRepository diagnosticos, VacunaRepository vacunas,
                          MascotaService mascotas) {
        this.diagnosticos = diagnosticos;
        this.vacunas = vacunas;
        this.mascotas = mascotas;
    }

    // ================= DIAGNÓSTICOS =================

    /** CREATE */
    public Diagnostico registrarDiagnostico(Usuario vet, DiagnosticoRequest r) {
        Mascota m = mascotas.obtener(vet, r.mascotaId());
        Diagnostico d = new Diagnostico();
        d.setMascota(m);
        d.setVeterinario(vet);
        d.setDescripcion(r.descripcion().trim());
        d.setTratamiento(limpiar(r.tratamiento()));
        return diagnosticos.save(d);
    }

    /** READ — propietario (solo sus mascotas) y veterinario */
    public List<Diagnostico> historial(Usuario usuario, Long mascotaId) {
        mascotas.obtener(usuario, mascotaId);
        return diagnosticos.findByMascotaIdOrderByFechaDesc(mascotaId);
    }

    /** UPDATE — solo el veterinario que lo registró */
    public Diagnostico actualizarDiagnostico(Usuario vet, Long id, DiagnosticoUpdateRequest r) {
        Diagnostico d = diagnosticoPropio(vet, id);
        d.setDescripcion(r.descripcion().trim());
        d.setTratamiento(limpiar(r.tratamiento()));
        return diagnosticos.save(d);
    }

    /** DELETE — solo el veterinario que lo registró */
    public void eliminarDiagnostico(Usuario vet, Long id) {
        diagnosticos.delete(diagnosticoPropio(vet, id));
    }

    // ================= VACUNAS =================

    /** CREATE */
    public Vacuna registrarVacuna(Usuario vet, VacunaRequest r) {
        Mascota m = mascotas.obtener(vet, r.mascotaId());
        validarFechas(r.fechaAplicacion(), r.proximaDosis());
        Vacuna v = new Vacuna();
        v.setMascota(m);
        v.setVeterinario(vet);
        v.setNombre(r.nombre().trim());
        v.setFechaAplicacion(r.fechaAplicacion());
        v.setProximaDosis(r.proximaDosis());
        return vacunas.save(v);
    }

    /** READ */
    public List<Vacuna> vacunas(Usuario usuario, Long mascotaId) {
        mascotas.obtener(usuario, mascotaId);
        return vacunas.findByMascotaIdOrderByFechaAplicacionDesc(mascotaId);
    }

    /** UPDATE — solo el veterinario que la registró */
    public Vacuna actualizarVacuna(Usuario vet, Long id, VacunaUpdateRequest r) {
        Vacuna v = vacunaPropia(vet, id);
        validarFechas(r.fechaAplicacion(), r.proximaDosis());
        v.setNombre(r.nombre().trim());
        v.setFechaAplicacion(r.fechaAplicacion());
        v.setProximaDosis(r.proximaDosis());
        return vacunas.save(v);
    }

    /** DELETE — solo el veterinario que la registró */
    public void eliminarVacuna(Usuario vet, Long id) {
        vacunas.delete(vacunaPropia(vet, id));
    }

    // ================= util =================

    private Diagnostico diagnosticoPropio(Usuario vet, Long id) {
        Diagnostico d = diagnosticos.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "El diagnóstico no existe."));
        if (!d.getVeterinario().getId().equals(vet.getId())) {
            throw new ApiException(HttpStatus.FORBIDDEN,
                    "Solo el veterinario que registró el diagnóstico puede modificarlo.");
        }
        return d;
    }

    private Vacuna vacunaPropia(Usuario vet, Long id) {
        Vacuna v = vacunas.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "La vacuna no existe."));
        if (!v.getVeterinario().getId().equals(vet.getId())) {
            throw new ApiException(HttpStatus.FORBIDDEN,
                    "Solo el veterinario que registró la vacuna puede modificarla.");
        }
        return v;
    }

    private void validarFechas(LocalDate aplicacion, LocalDate proxima) {
        if (proxima != null && proxima.isBefore(aplicacion)) {
            throw new ApiException(HttpStatus.BAD_REQUEST,
                    "La próxima dosis no puede ser anterior a la fecha de aplicación.");
        }
    }

    private String limpiar(String texto) {
        return texto == null || texto.isBlank() ? null : texto.trim();
    }
}

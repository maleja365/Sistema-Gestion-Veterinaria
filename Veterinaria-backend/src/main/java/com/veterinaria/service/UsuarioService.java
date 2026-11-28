package com.veterinaria.service;

import com.veterinaria.dto.Dtos.PropietarioRequest;
import com.veterinaria.dto.Dtos.RegistroRequest;
import com.veterinaria.dto.Dtos.VeterinarioRequest;
import com.veterinaria.exception.ApiException;
import com.veterinaria.model.Mascota;
import com.veterinaria.model.Usuario;
import com.veterinaria.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;

@Service
public class UsuarioService {

    public static final String ADMIN = "ADMIN";
    public static final String VETERINARIO = "VETERINARIO";
    public static final String PROPIETARIO = "PROPIETARIO";

    private final UsuarioRepository repository;
    private final PasswordEncoder encoder;
    private final MascotaRepository mascotas;
    private final CitaRepository citas;
    private final DiagnosticoRepository diagnosticos;
    private final VacunaRepository vacunas;

    public UsuarioService(UsuarioRepository repository, PasswordEncoder encoder,
                          MascotaRepository mascotas, CitaRepository citas,
                          DiagnosticoRepository diagnosticos, VacunaRepository vacunas) {
        this.repository = repository;
        this.encoder = encoder;
        this.mascotas = mascotas;
        this.citas = citas;
        this.diagnosticos = diagnosticos;
        this.vacunas = vacunas;
    }

    /** Usuario autenticado a partir del correo de la sesión. */
    public Usuario actual(String correo) {
        return repository.findByCorreo(correo)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Sesión no válida."));
    }

    // ---- Caso de uso: Registrarse (solo crea PROPIETARIO) ----
    public Usuario registrarPropietario(RegistroRequest r) {
        return crear(r.nombre(), r.correo(), r.password(), PROPIETARIO);
    }

    // ================= VETERINARIOS (CRUD del administrador) =================
    public List<Usuario> listarVeterinarios() {
        return repository.findByRol(VETERINARIO);
    }

    public Usuario crearVeterinario(VeterinarioRequest r) {
        if (r.password() == null || r.password().length() < 8) {
            throw new ApiException(HttpStatus.BAD_REQUEST,
                    "La contraseña debe tener al menos 8 caracteres.");
        }
        return crear(r.nombre(), r.correo(), r.password(), VETERINARIO);
    }

    public Usuario actualizarVeterinario(Long id, VeterinarioRequest r) {
        return actualizar(veterinario(id), r.nombre(), r.correo(), r.password());
    }

    public void eliminarVeterinario(Long id) {
        Usuario vet = veterinario(id);
        if (citas.existsByVeterinarioId(id) || diagnosticos.existsByVeterinarioId(id)
                || vacunas.existsByVeterinarioId(id)) {
            throw new ApiException(HttpStatus.CONFLICT,
                    "No se puede eliminar: el veterinario tiene citas o registros clínicos asociados.");
        }
        repository.delete(vet);
    }

    public Usuario veterinario(Long id) {
        return repository.findById(id)
                .filter(u -> VETERINARIO.equals(u.getRol()))
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "El veterinario no existe."));
    }

    // ================= PROPIETARIOS (el administrador los consulta, edita y elimina) =================
    // No se crean aquí: el propietario se registra solo (POST /api/auth/registro).
    public List<Usuario> listarPropietarios() {
        return repository.findByRol(PROPIETARIO);
    }

    public Usuario actualizarPropietario(Long id, PropietarioRequest r) {
        return actualizar(propietario(id), r.nombre(), r.correo(), r.password());
    }

    /** Elimina al propietario junto con sus mascotas y todo lo asociado a ellas. */
    @Transactional
    public void eliminarPropietario(Long id) {
        Usuario propietario = propietario(id);
        for (Mascota m : mascotas.findByPropietarioId(id)) {
            citas.deleteByMascotaId(m.getId());
            diagnosticos.deleteByMascotaId(m.getId());
            vacunas.deleteByMascotaId(m.getId());
            mascotas.delete(m);
        }
        repository.delete(propietario);
    }

    public Usuario propietario(Long id) {
        return repository.findById(id)
                .filter(u -> PROPIETARIO.equals(u.getRol()))
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "El propietario no existe."));
    }

    // ---- util ----
    private Usuario actualizar(Usuario u, String nombre, String correoNuevo, String password) {
        String correo = normalizar(correoNuevo);

        repository.findByCorreo(correo).ifPresent(otro -> {
            if (!otro.getId().equals(u.getId())) {
                throw new ApiException(HttpStatus.CONFLICT, "Ese correo ya está registrado.");
            }
        });

        if (password != null && !password.isBlank()) {
            if (password.length() < 8) {
                throw new ApiException(HttpStatus.BAD_REQUEST,
                        "La nueva contraseña debe tener al menos 8 caracteres.");
            }
            u.setPassword(encoder.encode(password));
        }
        u.setNombre(nombre.trim());
        u.setCorreo(correo);
        return repository.save(u);
    }

    private Usuario crear(String nombre, String correo, String password, String rol) {
        String email = normalizar(correo);
        if (repository.existsByCorreo(email)) {
            throw new ApiException(HttpStatus.CONFLICT, "Ya existe un usuario con ese correo.");
        }
        Usuario u = new Usuario();
        u.setNombre(nombre.trim());
        u.setCorreo(email);
        u.setPassword(encoder.encode(password));
        u.setRol(rol);
        return repository.save(u);
    }

    private String normalizar(String correo) {
        return correo.trim().toLowerCase(Locale.ROOT);
    }
}


package com.example.incidents;

import org.springframework.data.domain.*;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.util.*;

@RestController
@RequestMapping("/api/incidents")
@CrossOrigin
public class IncidentController {

    private final IncidentRepository repo;

    public IncidentController(IncidentRepository repo) {
        this.repo = repo;
    }

    @PostMapping
    public Incident create(@Valid @RequestBody Incident incident) {
        return repo.save(incident);
    }

    @GetMapping
    public Page<Incident> getAll(
            @RequestParam(defaultValue="0") int page,
            @RequestParam(defaultValue="10") int size,
            @RequestParam(required=false) String search,
            @RequestParam(required=false) String status,
            @RequestParam(required=false) String severity,
            @RequestParam(defaultValue="createdAt") String sortBy,
            @RequestParam(defaultValue="desc") String order) {

        Sort sort = order.equalsIgnoreCase("asc") ?
                Sort.by(sortBy).ascending() :
                Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);

        Specification<Incident> spec = Specification.where(null);

        if (search != null) {
            spec = spec.and((root, query, cb) ->
                cb.like(cb.lower(root.get("title")), "%" + search.toLowerCase() + "%"));
        }

        if (status != null) {
            spec = spec.and((root, query, cb) ->
                cb.equal(root.get("status"), status));
        }

        if (severity != null) {
            spec = spec.and((root, query, cb) ->
                cb.equal(root.get("severity"), severity));
        }

        return repo.findAll(spec, pageable);
    }

    @GetMapping("/{id}")
    public Incident getById(@PathVariable Long id) {
        return repo.findById(id).orElseThrow();
    }

    @PatchMapping("/{id}")
    public Incident update(@PathVariable Long id, @RequestBody Map<String,String> updates) {
        Incident incident = repo.findById(id).orElseThrow();

        if (updates.containsKey("status"))
            incident.setStatus(updates.get("status"));
        if (updates.containsKey("owner"))
            incident.setOwner(updates.get("owner"));
        if (updates.containsKey("summary"))
            incident.setSummary(updates.get("summary"));

        return repo.save(incident);
    }
}

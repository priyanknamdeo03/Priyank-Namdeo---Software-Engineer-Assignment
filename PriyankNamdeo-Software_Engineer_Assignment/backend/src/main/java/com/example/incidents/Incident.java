
package com.example.incidents;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(indexes = {
    @Index(name="idx_status", columnList="status"),
    @Index(name="idx_severity", columnList="severity"),
    @Index(name="idx_createdAt", columnList="createdAt")
})
public class Incident {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable=false)
    private String title;

    @Column(nullable=false)
    private String service;

    @Column(nullable=false)
    private String severity;

    @Column(nullable=false)
    private String status;

    private String owner;
    @Column(length=1000)
    private String summary;

    private Instant createdAt;
    private Instant updatedAt;

    @PrePersist
    public void prePersist() {
        createdAt = Instant.now();
        updatedAt = Instant.now();
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = Instant.now();
    }
}

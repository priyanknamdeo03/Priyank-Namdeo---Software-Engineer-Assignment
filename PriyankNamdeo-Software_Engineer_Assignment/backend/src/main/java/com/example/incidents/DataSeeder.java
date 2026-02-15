
package com.example.incidents;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.util.Random;

@Component
public class DataSeeder implements CommandLineRunner {

    private final IncidentRepository repo;

    public DataSeeder(IncidentRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {
        if (repo.count() > 0) return;

        String[] services = {"Payments","Orders","Search","Auth"};
        String[] severities = {"SEV1","SEV2","SEV3","SEV4"};
        String[] statuses = {"OPEN","MITIGATED","RESOLVED"};

        Random r = new Random();

        for (int i=1;i<=200;i++) {
            repo.save(Incident.builder()
                .title("Incident " + i)
                .service(services[r.nextInt(services.length)])
                .severity(severities[r.nextInt(severities.length)])
                .status(statuses[r.nextInt(statuses.length)])
                .owner("team-"+r.nextInt(10))
                .summary("Auto generated incident")
                .build());
        }
    }
}

package com.example.Rbac.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import com.example.Rbac.model.DataRecord;
import com.example.Rbac.repository.DataRepository;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner initDatabase(DataRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new DataRecord("System Logs", "Active", "Internal"));
                repository.save(new DataRecord("User Metrics", "1,240 clicks", "Web Analytics"));
                repository.save(new DataRecord("Security Score", "98/100", "Firewall API"));
                repository.save(new DataRecord("Database Status", "Slave Lag 0ms", "Replication Monitor"));
                repository.save(new DataRecord("API Traffic", "15.4k req/sec", "Cloud Gateway"));
            }
        };
    }
}

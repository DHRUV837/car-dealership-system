package com.dealership.repository;

import com.dealership.model.Category;
import com.dealership.model.Vehicle;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.springframework.test.context.ActiveProfiles;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import java.math.BigDecimal;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@Testcontainers

@ActiveProfiles("test")
class VehicleRepositoryTest {

    @Container
    @ServiceConnection
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16-alpine");

    @Autowired
    private VehicleRepository vehicleRepository;

    @Test
    void saveAndFindById_Success() {
        Vehicle vehicle = new Vehicle();
        vehicle.setMake("Toyota");
        vehicle.setModel("Camry");
        vehicle.setCategory(Category.SEDAN);
        vehicle.setPrice(new BigDecimal("25000.00"));
        vehicle.setQuantity(5);

        Vehicle saved = vehicleRepository.save(vehicle);
        assertThat(saved.getId()).isNotNull();

        Optional<Vehicle> found = vehicleRepository.findById(saved.getId());
        assertThat(found).isPresent();
        assertThat(found.get().getMake()).isEqualTo("Toyota");
    }
}

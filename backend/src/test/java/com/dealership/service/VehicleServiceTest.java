package com.dealership.service;

import com.dealership.dto.VehicleDto;
import com.dealership.model.Category;
import com.dealership.model.Vehicle;
import com.dealership.repository.VehicleRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.data.domain.Page;

import java.math.BigDecimal;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class VehicleServiceTest {

    @Mock
    private VehicleRepository vehicleRepository;

    @InjectMocks
    private VehicleService vehicleService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void createVehicle_Success() {
        VehicleDto request = new VehicleDto();
        request.setMake("Honda");
        request.setModel("Civic");
        request.setCategory(Category.SEDAN);
        request.setPrice(new BigDecimal("22000.00"));
        request.setQuantity(10);

        Vehicle saved = new Vehicle();
        saved.setId(1L);
        saved.setMake("Honda");
        saved.setModel("Civic");
        saved.setCategory(Category.SEDAN);
        saved.setPrice(new BigDecimal("22000.00"));
        saved.setQuantity(10);

        when(vehicleRepository.save(any(Vehicle.class))).thenReturn(saved);

        VehicleDto result = vehicleService.createVehicle(request);
        
        assertThat(result.getId()).isEqualTo(1L);
        assertThat(result.getMake()).isEqualTo("Honda");
    }

    @Test
    void getVehicle_NotFound() {
        when(vehicleRepository.findById(1L)).thenReturn(Optional.empty());
        assertThrows(RuntimeException.class, () -> vehicleService.getVehicle(1L));
    }

    @Test
    void searchVehicles_FiltersApplied() {
        // Mock the repository call to return a page of vehicles
        Page<Vehicle> mockPage = new org.springframework.data.domain.PageImpl<>(java.util.Collections.emptyList());
        when(vehicleRepository.findAll(any(org.springframework.data.jpa.domain.Specification.class), any(org.springframework.data.domain.Pageable.class)))
                .thenReturn(mockPage);

        vehicleService.searchVehicles("Toyota", null, null, new BigDecimal("10000"), null, org.springframework.data.domain.PageRequest.of(0, 10));

        verify(vehicleRepository).findAll(any(org.springframework.data.jpa.domain.Specification.class), any(org.springframework.data.domain.Pageable.class));
    }
}


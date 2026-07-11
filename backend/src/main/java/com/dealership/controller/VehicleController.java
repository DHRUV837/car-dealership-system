package com.dealership.controller;

import com.dealership.dto.VehicleDto;
import com.dealership.service.VehicleService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/vehicles")
public class VehicleController {

    private final VehicleService vehicleService;

    public VehicleController(VehicleService vehicleService) {
        this.vehicleService = vehicleService;
    }

    @PostMapping
    public ResponseEntity<VehicleDto> createVehicle(@Valid @RequestBody VehicleDto request) {
        return null;
    }

    @GetMapping
    public ResponseEntity<Page<VehicleDto>> getAllVehicles(Pageable pageable) {
        return null;
    }
}

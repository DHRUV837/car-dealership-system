package com.dealership.service;

import com.dealership.dto.VehicleDto;
import com.dealership.dto.VehicleDto;
import com.dealership.model.Vehicle;
import com.dealership.repository.VehicleRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class VehicleService {
    
    private final VehicleRepository vehicleRepository;
    private final PurchaseStrategy purchaseStrategy;
    private final RestockStrategy restockStrategy;

    public VehicleService(VehicleRepository vehicleRepository, PurchaseStrategy purchaseStrategy, RestockStrategy restockStrategy) {
        this.vehicleRepository = vehicleRepository;
        this.purchaseStrategy = purchaseStrategy;
        this.restockStrategy = restockStrategy;
    }

    public VehicleDto createVehicle(VehicleDto request) {
        Vehicle vehicle = new Vehicle();
        vehicle.setMake(request.getMake());
        vehicle.setModel(request.getModel());
        vehicle.setCategory(request.getCategory());
        vehicle.setPrice(request.getPrice());
        vehicle.setQuantity(request.getQuantity());

        Vehicle saved = vehicleRepository.save(vehicle);
        return mapToDto(saved);
    }

    public VehicleDto getVehicle(Long id) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));
        return mapToDto(vehicle);
    }

    public Page<VehicleDto> getAllVehicles(Pageable pageable) {
        return vehicleRepository.findAll(pageable).map(this::mapToDto);
    }

    public Page<VehicleDto> searchVehicles(String make, String model, com.dealership.model.Category category, java.math.BigDecimal minPrice, java.math.BigDecimal maxPrice, Pageable pageable) {
        org.springframework.data.jpa.domain.Specification<Vehicle> spec = com.dealership.repository.VehicleSpecification.filterBy(make, model, category, minPrice, maxPrice);
        return vehicleRepository.findAll(spec, pageable).map(this::mapToDto);
    }

    public VehicleDto updateVehicle(Long id, VehicleDto request) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));
        
        vehicle.setMake(request.getMake());
        vehicle.setModel(request.getModel());
        vehicle.setCategory(request.getCategory());
        vehicle.setPrice(request.getPrice());
        vehicle.setQuantity(request.getQuantity());

        Vehicle updated = vehicleRepository.save(vehicle);
        return mapToDto(updated);
    }

    public void deleteVehicle(Long id) {
        vehicleRepository.deleteById(id);
    }

    public void purchaseVehicle(Long id) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));
        purchaseStrategy.updateInventory(vehicle, 1);
        vehicleRepository.save(vehicle);
    }

    public void restockVehicle(Long id, int amount) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));
        restockStrategy.updateInventory(vehicle, amount);
        vehicleRepository.save(vehicle);
    }

    private VehicleDto mapToDto(Vehicle vehicle) {
        VehicleDto dto = new VehicleDto();
        dto.setId(vehicle.getId());
        dto.setMake(vehicle.getMake());
        dto.setModel(vehicle.getModel());
        dto.setCategory(vehicle.getCategory());
        dto.setPrice(vehicle.getPrice());
        dto.setQuantity(vehicle.getQuantity());
        return dto;
    }
}


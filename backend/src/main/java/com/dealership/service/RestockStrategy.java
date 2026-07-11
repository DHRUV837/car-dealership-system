package com.dealership.service;

import com.dealership.model.Vehicle;
import org.springframework.stereotype.Component;

@Component
public class RestockStrategy implements InventoryUpdateStrategy {
    @Override
    public void updateInventory(Vehicle vehicle, int amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Restock amount must be greater than zero");
        }
        vehicle.setQuantity(vehicle.getQuantity() + amount);
    }
}


package com.dealership.service;

import com.dealership.model.Vehicle;
import org.springframework.stereotype.Component;

@Component
public class PurchaseStrategy implements InventoryUpdateStrategy {
    @Override
    public void updateInventory(Vehicle vehicle, int amount) {
        if (vehicle.getQuantity() < amount) {
            throw new IllegalStateException("Not enough quantity in stock");
        }
        vehicle.setQuantity(vehicle.getQuantity() - amount);
    }
}


package com.dealership.service;

import com.dealership.model.Vehicle;
import org.springframework.stereotype.Component;

@Component
public class PurchaseStrategy implements InventoryUpdateStrategy {
    @Override
    public void updateInventory(Vehicle vehicle, int amount) {
    }
}

package com.dealership.service;

import com.dealership.model.Vehicle;

public interface InventoryUpdateStrategy {
    void updateInventory(Vehicle vehicle, int amount);
}

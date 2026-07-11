package com.dealership.service;

import com.dealership.model.Vehicle;
import org.junit.jupiter.api.Test;
import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;

class InventoryUpdateStrategyTest {

    @Test
    void purchaseStrategy_decrementsQuantity() {
        Vehicle vehicle = new Vehicle();
        vehicle.setQuantity(5);

        InventoryUpdateStrategy strategy = new PurchaseStrategy();
        strategy.updateInventory(vehicle, 1);

        assertThat(vehicle.getQuantity()).isEqualTo(4);
    }

    @Test
    void purchaseStrategy_throwsWhenQuantityIsZero() {
        Vehicle vehicle = new Vehicle();
        vehicle.setQuantity(0);

        InventoryUpdateStrategy strategy = new PurchaseStrategy();
        assertThrows(IllegalStateException.class, () -> strategy.updateInventory(vehicle, 1));
    }

    @Test
    void restockStrategy_incrementsQuantity() {
        Vehicle vehicle = new Vehicle();
        vehicle.setQuantity(5);

        InventoryUpdateStrategy strategy = new RestockStrategy();
        strategy.updateInventory(vehicle, 10);

        assertThat(vehicle.getQuantity()).isEqualTo(15);
    }
}

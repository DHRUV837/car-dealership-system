import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import VehicleCard from './VehicleCard';
import { AuthContext } from '../context/AuthContext';
import React from 'react';

// Mock the API module
vi.mock('../services/api', () => ({
    default: {
        post: vi.fn().mockResolvedValue({})
    }
}));

describe('VehicleCard Component', () => {
    const mockVehicle = {
        id: 1,
        make: 'Honda',
        model: 'Civic',
        category: 'SEDAN',
        price: 22000,
        quantity: 5
    };

    const renderWithContext = (component: React.ReactNode, isAdmin = false) => {
        return render(
            <AuthContext.Provider value={{
                isAuthenticated: true,
                isAdmin,
                login: vi.fn(),
                logout: vi.fn()
            }}>
                {component}
            </AuthContext.Provider>
        );
    };

    it('renders vehicle details correctly', () => {
        renderWithContext(<VehicleCard vehicle={mockVehicle} onPurchaseComplete={vi.fn()} />);
        
        expect(screen.getByText('Honda Civic')).toBeInTheDocument();
        expect(screen.getByText('SEDAN')).toBeInTheDocument();
        expect(screen.getByText('5 in stock')).toBeInTheDocument();
        expect(screen.getByText('$22,000')).toBeInTheDocument();
        
        const purchaseBtn = screen.getByRole('button', { name: /purchase/i });
        expect(purchaseBtn).not.toBeDisabled();
    });

    it('disables purchase button when quantity is 0', () => {
        const outOfStockVehicle = { ...mockVehicle, quantity: 0 };
        renderWithContext(<VehicleCard vehicle={outOfStockVehicle} onPurchaseComplete={vi.fn()} />);
        
        const purchaseBtn = screen.getByRole('button', { name: /unavailable/i });
        expect(purchaseBtn).toBeDisabled();
        expect(screen.getByText('Out of Stock')).toBeInTheDocument();
    });

    it('disables purchase button for admin users', () => {
        renderWithContext(<VehicleCard vehicle={mockVehicle} onPurchaseComplete={vi.fn()} />, true);
        
        const purchaseBtn = screen.getByRole('button', { name: /admins cannot purchase/i });
        expect(purchaseBtn).toBeDisabled();
    });
});

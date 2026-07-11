import { useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

interface VehicleCardProps {
    vehicle: {
        id: number;
        make: string;
        model: string;
        category: string;
        price: number;
        quantity: number;
    };
    onPurchaseComplete: () => void;
}

const VehicleCard = ({ vehicle, onPurchaseComplete }: VehicleCardProps) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { isAdmin } = useAuth();
    
    const outOfStock = vehicle.quantity <= 0;

    const handlePurchase = async () => {
        setLoading(true);
        setError('');
        try {
            await api.post(`/vehicles/${vehicle.id}/purchase`);
            onPurchaseComplete();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Purchase failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="vehicle-card">
            <div className="vehicle-img">
                {vehicle.make[0]}{vehicle.model[0]}
            </div>
            <div className="vehicle-details">
                <div className="vehicle-meta">
                    <span className="badge">{vehicle.category}</span>
                    <span className={`badge ${outOfStock ? 'out-of-stock' : ''}`}>
                        {outOfStock ? 'Out of Stock' : `${vehicle.quantity} in stock`}
                    </span>
                </div>
                <h3 className="vehicle-title">{vehicle.make} {vehicle.model}</h3>
                <div className="vehicle-price">${vehicle.price.toLocaleString()}</div>
                
                {error && <div className="error-msg" style={{ marginTop: '0.5rem' }}>{error}</div>}
                
                <div className="vehicle-actions" style={{ marginTop: '1rem' }}>
                    <button 
                        className="btn" 
                        onClick={handlePurchase}
                        disabled={outOfStock || loading || isAdmin}
                    >
                        {loading ? 'Processing...' : (outOfStock ? 'Unavailable' : (isAdmin ? 'Admins Cannot Purchase' : 'Purchase'))}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VehicleCard;

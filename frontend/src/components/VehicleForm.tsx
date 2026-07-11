import { useState } from 'react';
import api from '../services/api';

interface VehicleFormProps {
    vehicle?: any;
    onSuccess: () => void;
    onCancel: () => void;
}

const VehicleForm = ({ vehicle, onSuccess, onCancel }: VehicleFormProps) => {
    const [make, setMake] = useState(vehicle?.make || '');
    const [model, setModel] = useState(vehicle?.model || '');
    const [category, setCategory] = useState(vehicle?.category || 'SEDAN');
    const [price, setPrice] = useState(vehicle?.price || '');
    const [quantity, setQuantity] = useState(vehicle?.quantity || 0);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const data = { make, model, category, price: Number(price), quantity: Number(quantity) };

        try {
            if (vehicle?.id) {
                await api.put(`/vehicles/${vehicle.id}`, data);
            } else {
                await api.post('/vehicles', data);
            }
            onSuccess();
        } catch (err: any) {
            if (err.response?.data?.errors) {
                setError(Object.values(err.response.data.errors).join(', '));
            } else {
                setError(err.response?.data?.message || 'Failed to save vehicle');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ background: 'var(--secondary)', padding: '2rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
            <h3>{vehicle?.id ? 'Edit Vehicle' : 'Add New Vehicle'}</h3>
            {error && <div className="error-msg">{error}</div>}
            
            <div className="form-group">
                <label>Make</label>
                <input type="text" value={make} onChange={e => setMake(e.target.value)} required />
            </div>
            
            <div className="form-group">
                <label>Model</label>
                <input type="text" value={model} onChange={e => setModel(e.target.value)} required />
            </div>
            
            <div className="form-group">
                <label>Category</label>
                <select value={category} onChange={e => setCategory(e.target.value)} required>
                    <option value="SEDAN">Sedan</option>
                    <option value="SUV">SUV</option>
                    <option value="TRUCK">Truck</option>
                    <option value="COUPE">Coupe</option>
                    <option value="HATCHBACK">Hatchback</option>
                    <option value="VAN">Van</option>
                    <option value="CONVERTIBLE">Convertible</option>
                </select>
            </div>
            
            <div className="form-group">
                <label>Price</label>
                <input type="number" min="0" step="0.01" value={price} onChange={e => setPrice(e.target.value)} required />
            </div>
            
            <div className="form-group">
                <label>Quantity</label>
                <input type="number" min="0" value={quantity} onChange={e => setQuantity(e.target.value)} required />
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="submit" className="btn" disabled={loading}>
                    {loading ? 'Saving...' : 'Save'}
                </button>
                <button type="button" className="btn" style={{ background: '#475569' }} onClick={onCancel}>
                    Cancel
                </button>
            </div>
        </form>
    );
};

export default VehicleForm;

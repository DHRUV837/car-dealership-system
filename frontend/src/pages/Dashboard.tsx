import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import VehicleCard from '../components/VehicleCard';

const Dashboard = () => {
    const [vehicles, setVehicles] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { isAdmin, logout } = useAuth();
    const navigate = useNavigate();

    // Filters
    const [make, setMake] = useState('');
    const [model, setModel] = useState('');
    const [category, setCategory] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');

    const fetchVehicles = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const params = new URLSearchParams();
            if (make) params.append('make', make);
            if (model) params.append('model', model);
            if (category) params.append('category', category);
            if (minPrice) params.append('minPrice', minPrice);
            if (maxPrice) params.append('maxPrice', maxPrice);

            const res = await api.get(`/vehicles/search?${params.toString()}`);
            setVehicles(res.data.content || []);
        } catch (err: any) {
            setError('Failed to load vehicles');
        } finally {
            setLoading(false);
        }
    }, [make, model, category, minPrice, maxPrice]);

    useEffect(() => {
        fetchVehicles();
    }, [fetchVehicles]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Inventory Dashboard</h2>
                <div>
                    {isAdmin && (
                        <Link to="/admin" className="btn" style={{ marginRight: '1rem', display: 'inline-block', width: 'auto', background: 'var(--accent)' }}>
                            Admin Panel
                        </Link>
                    )}
                    <button className="btn danger" style={{ width: 'auto' }} onClick={handleLogout}>Logout</button>
                </div>
            </div>

            <div className="filters">
                <div className="form-group" style={{ marginBottom: 0, minWidth: '150px' }}>
                    <input type="text" placeholder="Make" value={make} onChange={e => setMake(e.target.value)} />
                </div>
                <div className="form-group" style={{ marginBottom: 0, minWidth: '150px' }}>
                    <input type="text" placeholder="Model" value={model} onChange={e => setModel(e.target.value)} />
                </div>
                <div className="form-group" style={{ marginBottom: 0, minWidth: '150px' }}>
                    <select value={category} onChange={e => setCategory(e.target.value)}>
                        <option value="">All Categories</option>
                        <option value="SEDAN">Sedan</option>
                        <option value="SUV">SUV</option>
                        <option value="TRUCK">Truck</option>
                        <option value="COUPE">Coupe</option>
                        <option value="HATCHBACK">Hatchback</option>
                        <option value="VAN">Van</option>
                        <option value="CONVERTIBLE">Convertible</option>
                    </select>
                </div>
                <div className="form-group" style={{ marginBottom: 0, width: '120px' }}>
                    <input type="number" placeholder="Min Price" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
                </div>
                <div className="form-group" style={{ marginBottom: 0, width: '120px' }}>
                    <input type="number" placeholder="Max Price" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
                </div>
            </div>

            {error && <div className="error-msg">{error}</div>}
            
            {loading ? (
                <div>Loading vehicles...</div>
            ) : vehicles.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--secondary)', borderRadius: '12px' }}>
                    <h3>No vehicles found</h3>
                    <p style={{ color: '#94a3b8' }}>Try adjusting your search filters.</p>
                </div>
            ) : (
                <div className="vehicle-grid">
                    {vehicles.map(v => (
                        <VehicleCard key={v.id} vehicle={v} onPurchaseComplete={fetchVehicles} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;

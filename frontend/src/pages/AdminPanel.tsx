import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import VehicleForm from '../components/VehicleForm';

const AdminPanel = () => {
    const [vehicles, setVehicles] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editingVehicle, setEditingVehicle] = useState<any>(null);
    const [showForm, setShowForm] = useState(false);

    const fetchVehicles = useCallback(async () => {
        setLoading(true);
        try {
            const res = await api.get('/vehicles');
            setVehicles(res.data.content || []);
        } catch (err: any) {
            setError('Failed to load vehicles');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchVehicles();
    }, [fetchVehicles]);

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this vehicle?')) return;
        try {
            await api.delete(`/vehicles/${id}`);
            fetchVehicles();
        } catch (err: any) {
            alert('Failed to delete vehicle');
        }
    };

    const handleRestock = async (id: number) => {
        const amountStr = prompt('Enter amount to restock:', '1');
        if (!amountStr) return;
        
        const amount = parseInt(amountStr, 10);
        if (isNaN(amount) || amount <= 0) {
            alert('Invalid amount');
            return;
        }

        try {
            await api.post(`/vehicles/${id}/restock?amount=${amount}`);
            fetchVehicles();
        } catch (err: any) {
            alert('Failed to restock vehicle');
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Admin Panel</h2>
                <div>
                    <Link to="/dashboard" className="btn" style={{ marginRight: '1rem', display: 'inline-block', width: 'auto', background: '#475569' }}>
                        Back to Dashboard
                    </Link>
                    {!showForm && (
                        <button className="btn" style={{ width: 'auto' }} onClick={() => setShowForm(true)}>
                            + Add Vehicle
                        </button>
                    )}
                </div>
            </div>

            {error && <div className="error-msg">{error}</div>}

            {showForm && (
                <div style={{ marginBottom: '2rem' }}>
                    <VehicleForm 
                        vehicle={editingVehicle}
                        onSuccess={() => {
                            setShowForm(false);
                            setEditingVehicle(null);
                            fetchVehicles();
                        }}
                        onCancel={() => {
                            setShowForm(false);
                            setEditingVehicle(null);
                        }}
                    />
                </div>
            )}

            {!showForm && (
                <div style={{ background: 'var(--secondary)', borderRadius: '12px', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ background: 'rgba(255,255,255,0.05)' }}>
                                <th style={{ padding: '1rem' }}>ID</th>
                                <th style={{ padding: '1rem' }}>Make</th>
                                <th style={{ padding: '1rem' }}>Model</th>
                                <th style={{ padding: '1rem' }}>Category</th>
                                <th style={{ padding: '1rem' }}>Price</th>
                                <th style={{ padding: '1rem' }}>Qty</th>
                                <th style={{ padding: '1rem' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={7} style={{ padding: '1rem', textAlign: 'center' }}>Loading...</td></tr>
                            ) : vehicles.map(v => (
                                <tr key={v.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <td style={{ padding: '1rem' }}>{v.id}</td>
                                    <td style={{ padding: '1rem' }}>{v.make}</td>
                                    <td style={{ padding: '1rem' }}>{v.model}</td>
                                    <td style={{ padding: '1rem' }}>{v.category}</td>
                                    <td style={{ padding: '1rem' }}>${v.price}</td>
                                    <td style={{ padding: '1rem' }}>{v.quantity}</td>
                                    <td style={{ padding: '1rem', display: 'flex', gap: '0.5rem' }}>
                                        <button 
                                            className="btn" 
                                            style={{ padding: '0.25rem 0.75rem', width: 'auto', background: 'var(--accent)' }}
                                            onClick={() => handleRestock(v.id)}
                                        >
                                            Restock
                                        </button>
                                        <button 
                                            className="btn" 
                                            style={{ padding: '0.25rem 0.75rem', width: 'auto' }}
                                            onClick={() => {
                                                setEditingVehicle(v);
                                                setShowForm(true);
                                            }}
                                        >
                                            Edit
                                        </button>
                                        <button 
                                            className="btn danger" 
                                            style={{ padding: '0.25rem 0.75rem', width: 'auto' }}
                                            onClick={() => handleDelete(v.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AdminPanel;

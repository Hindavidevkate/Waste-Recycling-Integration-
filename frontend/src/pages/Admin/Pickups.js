import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import { Eye } from 'lucide-react';

const PickupsPage = () => {
    const [pickups, setPickups] = useState([]);

    useEffect(() => {
        fetchPickups();
    }, []);

    const fetchPickups = async () => {
        try {
            const token = sessionStorage.getItem('token');
            const res = await API.get('/pickups/all', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setPickups(res.data);
        } catch (err) {
            console.error(err);
        }
    };


    return (
        <div>
            <h2>Pickup Requests</h2>
            <div className="table-container">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Waste Type</th>
                            <th>User</th>
                            <th>Status</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pickups.map(p => (
                            <tr key={p._id}>
                                <td>{p._id.substring(0, 6)}...</td>
                                <td>{p.wasteType}</td>
                                <td>{p.userId?.name || 'Unknown'}</td>
                                <td>
                                    <span className={`status-badge ${p.status === 'pending' ? 'status-pending' : p.status === 'completed' ? 'status-resolved' : ''}`}>
                                        {p.status}
                                    </span>
                                </td>
                                <td>{new Date(p.date).toLocaleDateString()}</td>
                                <td>
                                    <button className="action-btn" onClick={() => alert(`Pickup ID: ${p._id}\nWaste Type: ${p.wasteType}\nStatus: ${p.status}`)} title="View Details"><Eye size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PickupsPage;

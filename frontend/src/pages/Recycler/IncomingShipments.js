import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import PaymentGateway from '../../components/PaymentGateway';
const IncomingShipments = () => {
    const [shipments, setShipments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [paymentModal, setPaymentModal] = useState({ isOpen: false, shipment: null, type: 'producer' });

    const fetchShipments = React.useCallback(async () => {
        const token = sessionStorage.getItem('token');
        try {
            const res = await API.get('/recyclers/shipments', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setShipments(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchShipments();
    }, [fetchShipments]);

    const handleInspect = async (id, quality) => {
        const notes = prompt('Enter inspection notes:');
        const token = sessionStorage.getItem('token');
        try {
            await API.patch(`/recyclers/inspect/${id}`, {
                quality,
                notes
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert('Inspection completed and material added to inventory!');
            fetchShipments();
        } catch (err) {
            console.error(err);
            alert('Inspection failed');
        }
    };

    return (
        <div className="shipments">
            <div className="glass-card">
                <h3>Incoming Shipments</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Track waste deliveries and perform quality checks.</p>

                {loading ? (
                    <p>Loading shipments...</p>
                ) : (
                    <div className="shipment-list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {shipments.map(shipment => (
                            <div key={shipment._id} className="glass-card" style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <h4>{shipment.wasteType} - {shipment.estimatedWeight} kg</h4>
                                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>From: {shipment.userId?.name} | Transporter: {shipment.transporterId?.name || 'Assigned'}</p>
                                    </div>
                                    <div style={{ textAlign: 'right', minWidth: '150px' }}>
                                        <span className={`status-badge ${shipment.deliveryStatus}`} style={{
                                            padding: '0.3rem 0.8rem',
                                            borderRadius: '20px',
                                            fontSize: '0.8rem',
                                            background: shipment.deliveryStatus === 'delivered' ? 'rgba(76, 175, 80, 0.2)' : 'rgba(255, 152, 0, 0.2)',
                                            color: shipment.deliveryStatus === 'delivered' ? '#4caf50' : '#ff9800'
                                        }}>
                                            {shipment.deliveryStatus}
                                        </span>
                                        <div style={{ marginTop: '0.5rem' }}>
                                            {shipment.deliveryStatus === 'delivered' && shipment.status !== 'completed' && (
                                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                    <button onClick={() => handleInspect(shipment._id, 'High')} style={{ padding: '0.3rem 0.6rem', background: '#4caf50', border: 'none', borderRadius: '4px', color: 'white', cursor: 'pointer' }}>High Qlty</button>
                                                    <button onClick={() => handleInspect(shipment._id, 'Medium')} style={{ padding: '0.3rem 0.6rem', background: '#ff9800', border: 'none', borderRadius: '4px', color: 'white', cursor: 'pointer' }}>Medium</button>
                                                </div>
                                            )}
                                        </div>

                                        {shipment.status === 'completed' && (
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
                                                {/* Producer Payment */}
                                                {!shipment.isPaid ? (
                                                    <button
                                                        onClick={() => setPaymentModal({ isOpen: true, shipment, type: 'producer' })}
                                                        style={{ padding: '0.5rem', background: '#2e7d32', border: 'none', borderRadius: '8px', color: 'white', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}
                                                    >
                                                        Pay Producer (₹{shipment.price})
                                                    </button>
                                                ) : (
                                                    <div style={{ padding: '0.4rem', background: 'rgba(76, 175, 80, 0.1)', color: '#4caf50', fontSize: '0.7rem', fontWeight: 'bold', borderRadius: '6px' }}>
                                                        PRODUCER PAID
                                                    </div>
                                                )}

                                                {/* Transporter Payment */}
                                                {!shipment.isTransporterPaid ? (
                                                    <button
                                                        onClick={() => setPaymentModal({ isOpen: true, shipment, type: 'transporter' })}
                                                        style={{ padding: '0.5rem', background: '#1565c0', border: 'none', borderRadius: '8px', color: 'white', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}
                                                    >
                                                        Pay Transporter (₹1500)
                                                    </button>
                                                ) : (
                                                    <div style={{ padding: '0.4rem', background: 'rgba(33, 150, 243, 0.1)', color: '#2196f3', fontSize: '0.7rem', fontWeight: 'bold', borderRadius: '6px' }}>
                                                        TRANSPORTER PAID
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <PaymentGateway
                isOpen={paymentModal.isOpen}
                onClose={() => setPaymentModal({ isOpen: false, shipment: null, type: 'producer' })}
                amount={paymentModal.type === 'transporter' ? 1500 : paymentModal.shipment?.price}
                pickupId={paymentModal.shipment?._id}
                recipientType={paymentModal.type}
                onPaymentSuccess={fetchShipments}
            />
        </div>
    );
};

export default IncomingShipments;

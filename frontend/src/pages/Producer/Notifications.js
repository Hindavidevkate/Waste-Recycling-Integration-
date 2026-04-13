import React, { useState, useEffect } from 'react';
import { Bell, CheckCheck, Inbox, Clock, CheckCircle2 } from 'lucide-react';
import API from '../../services/api';

const Notifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchNotifications();
    }, []);

    const fetchNotifications = async () => {
        try {
            const token = sessionStorage.getItem('token');
            const res = await API.get('/notifications', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setNotifications(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching notifications:', err);
            setLoading(false);
        }
    };

    const markAsRead = async (id) => {
        try {
            const token = sessionStorage.getItem('token');
            await API.put(`/notifications/${id}/read`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setNotifications(notifications.map(n => n._id === id ? { ...n, read: true } : n));
        } catch (err) {
            console.error(err);
        }
    };

    const markAllAsRead = async () => {
        try {
            const token = sessionStorage.getItem('token');
            await API.put('/notifications/read-all', {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setNotifications(notifications.map(n => ({ ...n, read: true })));
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="w-12 h-12 border-4 border-eco-200 border-t-eco-600 rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
                    <p className="text-gray-500 mt-1">Stay updated with your recycling activities and offers.</p>
                </div>
                {notifications.some(n => !n.read) && (
                    <button
                        onClick={markAllAsRead}
                        className="flex items-center gap-2 px-6 py-2.5 bg-white border border-gray-100 rounded-xl text-sm font-bold text-gray-600 hover:bg-eco-50 hover:text-eco-600 hover:border-eco-100 transition-all shadow-sm"
                    >
                        <CheckCheck size={18} />
                        Mark All as Read
                    </button>
                )}
            </div>

            {notifications.length === 0 ? (
                <div className="bg-white rounded-[32px] p-20 text-center border border-gray-100 shadow-sm">
                    <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                        <Inbox size={40} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">All clear!</h2>
                    <p className="text-gray-500 max-w-sm mx-auto">You don't have any notifications at the moment. We'll let you know when something important happens.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {notifications.map(notif => (
                        <div
                            key={notif._id}
                            className={`group relative p-6 rounded-[24px] border transition-all duration-300 cursor-pointer overflow-hidden ${notif.read
                                ? 'bg-white border-gray-50'
                                : 'bg-white border-eco-100 shadow-md shadow-eco-600/5 ring-1 ring-eco-50'
                                }`}
                            onClick={() => !notif.read && markAsRead(notif._id)}
                        >
                            {!notif.read && (
                                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-eco-600" />
                            )}

                            <div className="flex items-start gap-4">
                                <div className={`p-3 rounded-2xl ${notif.read ? 'bg-gray-50 text-gray-400' : 'bg-eco-50 text-eco-600'}`}>
                                    {notif.type === 'offer' ? <CheckCircle2 size={24} /> : <Bell size={24} />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-1">
                                        <p className={`text-base truncate ${notif.read ? 'text-gray-600' : 'text-gray-900 font-bold'}`}>
                                            {notif.message}
                                        </p>
                                        {!notif.read && (
                                            <span className="w-2.5 h-2.5 bg-eco-600 rounded-full ring-4 ring-eco-50 ml-4 shrink-0" />
                                        )}
                                    </div>
                                    <div className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-widest text-gray-400">
                                        <span className="flex items-center gap-1.5">
                                            <Clock size={12} />
                                            {new Date(notif.createdAt).toLocaleDateString() === new Date().toLocaleDateString()
                                                ? new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                                                : new Date(notif.createdAt).toLocaleDateString()
                                            }
                                        </span>
                                        <span className="bg-gray-50 px-2 py-0.5 rounded text-gray-400">
                                            {notif.type || 'System'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Notifications;

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../services/api';
import {
    Users,
    Truck,
    Factory,
    Trash2,
    TrendingUp,
    AlertCircle,
    CheckCircle2,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';

const DashboardHome = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalPickups: 0,
        totalRecyclers: 0,
        totalTransporters: 0,
        pendingPickups: 0,
        activeBids: 0,
        pendingComplaints: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const token = sessionStorage.getItem('token');
            const res = await API.get('/admin/stats', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setStats(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching admin stats:', err);
            setLoading(false);
        }
    };

    const statCards = [
        { title: 'Total Users', value: stats.totalUsers, icon: <Users size={24} />, color: 'bg-blue-500', trend: '+12%', isUp: true },
        { title: 'Waste Pickups', value: stats.totalPickups, icon: <Trash2 size={24} />, color: 'bg-eco-600', trend: '+5%', isUp: true },
        { title: 'Active Recyclers', value: stats.totalRecyclers, icon: <Factory size={24} />, color: 'bg-purple-600', trend: '+2%', isUp: true },
        { title: 'Verified Transporters', value: stats.totalTransporters, icon: <Truck size={24} />, color: 'bg-amber-500', trend: '-1%', isUp: false },
    ];

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="w-12 h-12 border-4 border-eco-200 border-t-eco-600 rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">System Overview</h1>
                <p className="text-gray-500 mt-1">Real-time metrics and platform activity monitoring.</p>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((card, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-2xl ${card.color} text-white`}>
                                {card.icon}
                            </div>
                            <div className={`flex items-center gap-1 text-sm font-bold ${card.isUp ? 'text-green-500' : 'text-red-500'}`}>
                                {card.isUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                                {card.trend}
                            </div>
                        </div>
                        <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">{card.title}</h3>
                        <p className="text-3xl font-bold text-gray-900 mt-1">{card.value.toLocaleString()}</p>
                    </div>
                ))}
            </div>

            {/* Main Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-bold">Recent Pickups</h3>
                        <button onClick={() => navigate('/admin/pickups')} className="text-eco-600 text-sm font-bold hover:underline">View All</button>
                    </div>
                    <div className="space-y-6">
                        {[1, 2, 3, 4].map((item) => (
                            <div key={item} onClick={() => navigate('/admin/pickups')} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors cursor-pointer group">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-eco-600 shadow-sm group-hover:scale-110 transition-transform">
                                        <Trash2 size={20} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900">Electronics - 45kg</p>
                                        <p className="text-xs text-gray-400">Scheduled by GreenTech Solutions • 2 hrs ago</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1 bg-yellow-100 text-yellow-700 text-[10px] font-black uppercase tracking-widest rounded-full">
                                    <AlertCircle size={12} />
                                    Pending
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions & Status */}
                <div className="space-y-8">
                    <div className="bg-eco-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden group">
                        <div className="absolute top-[-20px] right-[-20px] opacity-10 group-hover:scale-125 transition-transform duration-700">
                            <TrendingUp size={150} />
                        </div>
                        <h3 className="text-xl font-bold mb-4 relative z-10">Platform Health</h3>
                        <div className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl backdrop-blur-md mb-6 relative z-10">
                            <CheckCircle2 size={24} className="text-eco-300" />
                            <div>
                                <p className="text-sm font-bold">99.9% Uptime</p>
                                <p className="text-xs text-eco-100">Across all microservices</p>
                            </div>
                        </div>
                        <button onClick={() => navigate('/admin/reports')} className="w-full py-3 bg-white text-eco-600 font-bold rounded-xl shadow-lg hover:bg-gray-50 transition-all relative z-10">
                            View Server Logs
                        </button>
                    </div>

                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                        <h3 className="text-lg font-bold mb-6">Action Required</h3>
                        <div className="space-y-4">
                            <div onClick={() => navigate('/admin/complaints')} className="p-4 border-l-4 border-red-500 bg-red-50 rounded-r-xl cursor-pointer hover:bg-red-100 transition-colors">
                                <p className="text-sm font-bold text-red-700">{stats.pendingComplaints} Unresolved Complaints</p>
                                <p className="text-xs text-red-500 mt-1">Requires admin attention</p>
                            </div>
                            <div onClick={() => navigate('/admin/pickups')} className="p-4 border-l-4 border-eco-500 bg-eco-50 rounded-r-xl cursor-pointer hover:bg-eco-100 transition-colors">
                                <p className="text-sm font-bold text-eco-700">{stats.pendingPickups} Pending Pickups</p>
                                <p className="text-xs text-eco-500 mt-1">Ready for transport assignment</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardHome;

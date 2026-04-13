import React, { useState, useEffect } from 'react';
import { Package, TrendingUp, DollarSign, Clock, ArrowRight, PlusCircle, AlertCircle, CheckCircle2, History } from 'lucide-react';
import { Link } from 'react-router-dom';
import API from '../../services/api';

const DashboardHome = () => {
    const [stats, setStats] = useState({
        totalListings: 0,
        activeListings: 0,
        completedListings: 0,
        totalEarnings: 0
    });
    const [recentListings, setRecentListings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const token = sessionStorage.getItem('token');
            const res = await API.get('/pickups', {
                headers: { Authorization: `Bearer ${token}` }
            });
            const listings = res.data;

            setStats({
                totalListings: listings.length,
                activeListings: listings.filter(l => l.status === 'pending' || l.status === 'accepted' || l.status === 'in-transit').length,
                completedListings: listings.filter(l => l.status === 'completed').length,
                totalEarnings: listings.filter(l => l.status === 'completed').reduce((sum, l) => sum + (l.price || 0), 0)
            });

            setRecentListings(listings.slice(0, 5));
            setLoading(false);
        } catch (err) {
            console.error('Error fetching producer dashboard data:', err);
            setLoading(false);
        }
    };

    const statCards = [
        { title: 'Total Listings', value: stats.totalListings, icon: <Package size={24} />, color: 'bg-blue-500' },
        { title: 'Active Requests', value: stats.activeListings, icon: <Clock size={24} />, color: 'bg-amber-500' },
        { title: 'Completed', value: stats.completedListings, icon: <CheckCircle2 size={24} />, color: 'bg-eco-600' },
        { title: 'Total Earnings', value: `₹${stats.totalEarnings}`, icon: <DollarSign size={24} />, color: 'bg-purple-600' },
    ];

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="w-12 h-12 border-4 border-eco-200 border-t-eco-600 rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Producer Dashboard</h1>
                    <p className="text-gray-500 mt-1">Track your waste contributions and earnings.</p>
                </div>
                <Link to="/producer/create" className="btn-eco flex items-center gap-2 w-max">
                    <PlusCircle size={20} />
                    New Waste Listing
                </Link>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((card, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className={`w-12 h-12 rounded-2xl ${card.color} text-white flex items-center justify-center mb-4 shadow-lg shadow-gray-200`}>
                            {card.icon}
                        </div>
                        <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest">{card.title}</h3>
                        <p className="text-2xl font-bold text-gray-900 mt-1">{card.value}</p>
                    </div>
                ))}
            </div>

            {/* Content Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 p-8 overflow-hidden relative">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-bold text-gray-900">Latest Listings</h3>
                        <Link to="/producer/listings" className="text-eco-600 text-sm font-bold flex items-center gap-1 hover:underline group">
                            View All <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="space-y-4">
                        {recentListings.length > 0 ? (
                            recentListings.map((listing) => (
                                <div key={listing._id} className="group flex items-center justify-between p-5 bg-gray-50 rounded-2xl hover:bg-eco-50/50 hover:ring-1 hover:ring-eco-100 transition-all cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-eco-600 font-bold group-hover:scale-110 transition-transform">
                                            {listing.wasteType.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900">{listing.wasteType}</p>
                                            <p className="text-xs text-gray-400 font-medium">
                                                {listing.estimatedWeight}kg • ₹{listing.price}
                                            </p>
                                        </div>
                                    </div>
                                    <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full flex items-center gap-1.5 ${listing.status === 'completed' ? 'bg-eco-100 text-eco-700' :
                                        listing.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                                            'bg-blue-100 text-blue-700'
                                        }`}>
                                        <div className={`w-1.5 h-1.5 rounded-full ${listing.status === 'completed' ? 'bg-eco-500' :
                                            listing.status === 'pending' ? 'bg-amber-500' :
                                                'bg-blue-500'
                                            }`} />
                                        {listing.status}
                                    </span>
                                </div>
                            ))
                        ) : (
                            <div className="py-12 text-center">
                                <AlertCircle size={48} className="mx-auto text-gray-300 mb-4" />
                                <p className="text-gray-500 font-medium">No listings found yet.</p>
                                <Link to="/producer/create" className="text-eco-600 text-sm font-bold mt-2 inline-block">Start by listing some waste</Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* Impact Summary */}
                <div className="space-y-8">
                    <div className="bg-gradient-to-br from-eco-600 to-eco-800 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden group">
                        <div className="absolute top-[-20px] right-[-20px] opacity-10 group-hover:scale-125 transition-transform duration-700">
                            <TrendingUp size={150} />
                        </div>
                        <h3 className="text-xl font-bold mb-2 relative z-10">Eco Impact</h3>
                        <p className="text-eco-100 text-sm mb-6 relative z-10 font-medium">Your contributions are making a difference!</p>

                        <div className="space-y-6 relative z-10">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-eco-100">CO2 Saved</span>
                                <span className="font-bold">124.5 kg</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-eco-100">Materials Recycled</span>
                                <span className="font-bold">450 kg</span>
                            </div>
                            <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden mt-2">
                                <div className="bg-white h-full w-[78%]" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                        <h3 className="text-lg font-bold text-gray-900 mb-6">Quick Actions</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <Link to="/producer/create" className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-2xl hover:bg-eco-50 hover:text-eco-600 transition-all text-center">
                                <PlusCircle size={24} />
                                <span className="text-xs font-bold">New Listing</span>
                            </Link>
                            <Link to="/producer/history" className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-2xl hover:bg-eco-50 hover:text-eco-600 transition-all text-center">
                                <History size={24} />
                                <span className="text-xs font-bold">History</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardHome;

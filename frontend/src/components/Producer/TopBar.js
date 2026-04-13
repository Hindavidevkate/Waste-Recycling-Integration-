import React, { useState, useEffect } from 'react';
import { LogOut, Bell, Search, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import API from '../../services/api';

const TopBar = () => {
    const user = JSON.parse(sessionStorage.getItem('user')) || { name: 'Producer' };
    const navigate = useNavigate();
    const [unreadCount, setUnreadCount] = useState(0);

    useEffect(() => {
        fetchUnreadCount();
    }, []);

    const fetchUnreadCount = async () => {
        try {
            const token = sessionStorage.getItem('token');
            const res = await API.get('/notifications', {
                headers: { Authorization: `Bearer ${token}` }
            });
            const unread = res.data.filter(n => !n.read).length;
            setUnreadCount(unread);
        } catch (err) {
            console.error(err);
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");
        window.location.href = "/login";
    };

    return (
        <div className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-30 shadow-sm transition-all duration-300">
            <div className="flex items-center gap-4 flex-1">
                <div className="relative w-full max-w-sm hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search listings, ships..."
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-eco-500 focus:bg-white outline-none transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/producer/notifications')}
                        className="relative p-2.5 text-gray-400 hover:text-eco-600 hover:bg-eco-50 rounded-xl transition-all"
                    >
                        <Bell size={20} />
                        {unreadCount > 0 && (
                            <span className="absolute top-2 right-2 w-4 h-4 bg-eco-600 rounded-full text-[10px] text-white flex items-center justify-center font-bold ring-2 ring-white">
                                {unreadCount}
                            </span>
                        )}
                    </button>
                    <button className="p-2.5 text-gray-400 hover:text-eco-600 hover:bg-eco-50 rounded-xl transition-all">
                        <Settings size={20} />
                    </button>
                </div>

                <div className="h-8 w-px bg-gray-100 mx-1" />

                <div className="flex items-center gap-4 group">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-bold text-gray-900 group-hover:text-eco-600 transition-colors uppercase tracking-tight">{user.name}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{user.role}</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-eco-100 to-eco-200 text-eco-700 flex items-center justify-center font-bold shadow-inner">
                            {user.name.charAt(0)}
                        </div>
                        <button
                            onClick={handleLogout}
                            className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all active:scale-95"
                            title="Sign Out"
                        >
                            <LogOut size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopBar;

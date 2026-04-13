import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Plus,
    Package,
    History,
    Bell,
    User,
    Recycle,
    Trophy
} from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { path: '/producer', name: 'Dashboard', icon: <LayoutDashboard size={20} />, end: true },
        { path: '/producer/create', name: 'Create Listing', icon: <Plus size={20} /> },
        { path: '/producer/listings', name: 'My Listings', icon: <Package size={20} /> },
        { path: '/producer/history', name: 'History', icon: <History size={20} /> },
        { path: '/producer/notifications', name: 'Notifications', icon: <Bell size={20} /> },
        { path: '/producer/profile', name: 'Profile', icon: <User size={20} /> },
    ];

    return (
        <div className="w-64 bg-white border-r border-gray-100 flex flex-col h-screen fixed left-0 top-0 overflow-y-auto z-40">
            <div className="p-6 border-b border-gray-50 flex items-center gap-3">
                <div className="bg-eco-100 p-2 rounded-lg">
                    <Recycle size={28} className="text-eco-600" />
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-eco-600 to-eco-800">
                    EcoCycle
                </span>
            </div>

            <nav className="flex-grow p-4 space-y-1.5 mt-4">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.end}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                                ? 'bg-eco-600 text-white shadow-lg shadow-eco-200'
                                : 'text-gray-500 hover:bg-eco-50 hover:text-eco-700'
                            }`
                        }
                    >
                        <span className="shrink-0 transition-transform group-hover:scale-110">
                            {item.icon}
                        </span>
                        <span className="font-medium text-sm">{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-50">
                <div className="bg-gradient-to-r from-eco-500 to-eco-700 rounded-2xl p-4 text-white">
                    <div className="flex items-center gap-2 mb-2">
                        <Trophy size={16} className="text-eco-200" />
                        <span className="text-xs font-bold uppercase tracking-wider">Eco Level 4</span>
                    </div>
                    <p className="text-sm font-medium mb-3">1,250 points to Level 5</p>
                    <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-white h-full w-[65%]" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;

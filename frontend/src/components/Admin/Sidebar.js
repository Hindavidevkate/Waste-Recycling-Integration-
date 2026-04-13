import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Factory,
    Trash2,
    Tag,
    FileText,
    ShieldAlert,
    Recycle,
    Truck,
    Briefcase
} from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { path: '/admin', name: 'Dashboard', icon: <LayoutDashboard size={20} />, end: true },
        { path: '/admin/users', name: 'Users', icon: <Users size={20} /> },
        { path: '/admin/producers', name: 'Producers', icon: <Briefcase size={20} /> },
        { path: '/admin/recyclers', name: 'Recyclers', icon: <Factory size={20} /> },
        { path: '/admin/transporters', name: 'Transporters', icon: <Truck size={20} /> },
        { path: '/admin/pickups', name: 'Pickups', icon: <Trash2 size={20} /> },
        { path: '/admin/reports', name: 'Reports', icon: <FileText size={20} /> },
        { path: '/admin/complaints', name: 'Complaints', icon: <ShieldAlert size={20} /> },
    ];

    return (
        <div className="w-64 bg-gray-900 text-white flex flex-col h-screen fixed left-0 top-0 overflow-y-auto z-40">
            <div className="p-6 border-b border-gray-800 flex items-center gap-3">
                <div className="bg-eco-600 p-2 rounded-lg">
                    <Recycle size={24} className="text-white" />
                </div>
                <span className="text-xl font-bold tracking-tight">EcoAdmin</span>
            </div>

            <nav className="flex-grow p-4 space-y-2 mt-4">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.end}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                                ? 'bg-eco-600 text-white shadow-lg shadow-eco-900/20'
                                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                            }`
                        }
                    >
                        <span className="shrink-0 transition-transform group-hover:scale-110">
                            {item.icon}
                        </span>
                        <span className="font-medium">{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-800">
                <div className="bg-gray-800/50 rounded-2xl p-4">
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-2">System Status</p>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-eco-500 animate-pulse" />
                        <span className="text-sm font-medium text-gray-300">All Systems Go</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;

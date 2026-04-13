import React, { useEffect, useState, useCallback } from 'react';
import API from '../../services/api';
import { User, Trash2, Edit, Search, Filter, MoreVertical, ShieldCheck, Mail, Phone } from 'lucide-react';

const UsersPage = ({ roleFilter }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchUsers = useCallback(async () => {
        try {
            const token = sessionStorage.getItem('token');
            const url = roleFilter ? `/admin/users?role=${roleFilter}` : '/admin/users';
            const res = await API.get(url, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUsers(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching users:', err);
            setLoading(false);
        }
    }, [roleFilter]);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        try {
            const token = sessionStorage.getItem('token');
            await API.delete(`/admin/users/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUsers(users.filter(u => u._id !== id));
        } catch (err) {
            alert('Failed to delete user');
        }
    };

    const handleEdit = async (user) => {
        const newName = prompt('Enter new name for the user:', user.name);
        if (!newName || newName === user.name) return;
        try {
            const token = sessionStorage.getItem('token');
            await API.put(`/admin/users/${user._id}`, { name: newName }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchUsers();
        } catch (err) {
            alert('Failed to update user');
        }
    };

    const handleViewMore = (user) => {
        alert(`Detailed Info for ${user.name}:\nEmail: ${user.email}\nPhone: ${user.phone || 'N/A'}\nRole: ${user.role}\nDatabase ID: ${user._id}`);
    };

    const handleAddUser = async () => {
        const name = prompt("Enter the new user's full name:");
        if (!name) return;
        const email = prompt("Enter the new user's email address:");
        if (!email) return;
        const password = prompt("Enter a starting password for this user:");
        if (!password) return;
        
        let role = roleFilter;
        if (!role) {
            role = prompt("Enter user role (producer, transporter, recycler, admin):", "producer");
            if (!['producer', 'transporter', 'recycler', 'admin'].includes(role)) {
                alert("Invalid role. User creation cancelled.");
                return;
            }
        }

        try {
            await API.post('/auth/register', { name, email, password, role });
            fetchUsers();
            alert(`Successfully added new ${role}: ${name}!`);
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to create user');
        }
    };

    const handleExportCSV = () => {
        let csvContent = "data:text/csv;charset=utf-8,";
        csvContent += "ID,Name,Email,Phone,Role\r\n";
        filteredUsers.forEach(u => {
            const row = `${u._id},${(u.name || '').replace(/,/g, '')},${u.email},${u.phone || 'N/A'},${u.role}`;
            csvContent += row + "\r\n";
        });
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `Users_Export_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleFilter = () => {
        const query = prompt('Enter a specific role, phone number, or name to advanced filter by:');
        if (query !== null) {
            setSearchTerm(query);
        }
    };

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (user.phone && user.phone.includes(searchTerm))
    );

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="w-10 h-10 border-4 border-eco-200 border-t-eco-600 rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">{roleFilter ? `${roleFilter.charAt(0).toUpperCase() + roleFilter.slice(1)}s` : 'All Users'}</h1>
                    <p className="text-gray-500 mt-1">Manage and audit user accounts across the platform.</p>
                </div>
                <button onClick={handleAddUser} className="btn-eco flex items-center gap-2">
                    <User size={18} /> Add New {roleFilter ? roleFilter.charAt(0).toUpperCase() + roleFilter.slice(1) : 'User'}
                </button>
            </div>

            {/* Controls */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-eco-500 outline-none transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <button onClick={handleFilter} className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-gray-50 text-gray-600 rounded-xl border border-gray-200 hover:bg-gray-100 transition-colors text-sm font-medium">
                        <Filter size={16} /> Filters
                    </button>
                    <button onClick={handleExportCSV} className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-gray-50 text-gray-600 rounded-xl border border-gray-200 hover:bg-gray-100 transition-colors text-sm font-medium">
                        Export CSV
                    </button>
                </div>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 italic">
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">User</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Contact Info</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Role</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredUsers.length > 0 ? filteredUsers.map((user) => (
                                <tr key={user._id} className="hover:bg-eco-50/30 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center font-bold text-gray-400 group-hover:bg-eco-100 group-hover:text-eco-600 transition-colors">
                                                {user.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-gray-900">{user.name}</p>
                                                <p className="text-xs text-gray-400">ID: {user._id.slice(-6).toUpperCase()}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                                <Mail size={12} className="text-gray-400" />
                                                {user.email}
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                                <Phone size={12} className="text-gray-400" />
                                                {user.phone || 'N/A'}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest flex w-max items-center gap-1.5 ${user.role === 'admin' ? 'bg-red-100 text-red-700' :
                                            user.role === 'recycler' ? 'bg-purple-100 text-purple-700' :
                                                user.role === 'producer' ? 'bg-blue-100 text-blue-700' :
                                                    'bg-eco-100 text-eco-700'
                                            }`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center gap-1.5 text-xs text-eco-600 font-bold">
                                            <ShieldCheck size={14} />
                                            Active
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button onClick={() => handleEdit(user)} className="p-2 text-gray-400 hover:text-eco-600 hover:bg-eco-50 rounded-lg transition-all" title="Edit">
                                                <Edit size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(user._id)}
                                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                                title="Delete"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                            <button onClick={() => handleViewMore(user)} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-all" title="More Info">
                                                <MoreVertical size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                        No users found matching your search.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UsersPage;

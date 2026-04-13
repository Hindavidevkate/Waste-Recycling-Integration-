import React, { useState, useEffect } from 'react';
import { Save, User, Building, Mail, Phone, MapPin, BadgeCheck, Zap, ShieldCheck, CheckCircle2 } from 'lucide-react';
import API from '../../services/api';

const Profile = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        businessName: '',
        gstin: '',
        wasteGenerationCapacity: '',
        businessType: ''
    });
    const [isSaving, setIsSaving] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const token = sessionStorage.getItem('token');
            const res = await API.get('/auth/me', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setFormData({
                name: res.data.name || '',
                email: res.data.email || '',
                phone: res.data.phone || '',
                address: res.data.address || '',
                businessName: res.data.businessName || '',
                gstin: res.data.gstin || '',
                wasteGenerationCapacity: res.data.wasteGenerationCapacity || '',
                businessType: res.data.businessType || ''
            });
            setLoading(false);
        } catch (err) {
            console.error('Error fetching profile:', err);
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            const token = sessionStorage.getItem('token');
            const user = JSON.parse(sessionStorage.getItem('user'));
            await API.put(`/admin/users/${user.id}`, formData, {
                headers: { Authorization: `Bearer ${token}` }
            });

            sessionStorage.setItem('user', JSON.stringify({ ...user, name: formData.name }));
            setTimeout(() => setIsSaving(false), 1000);
        } catch (err) {
            console.error('Failed to update profile:', err);
            setIsSaving(false);
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="w-12 h-12 border-4 border-eco-200 border-t-eco-600 rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="max-w-5xl mx-auto space-y-10 animate-fade-in pb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="flex items-center gap-6">
                    <div className="w-24 h-24 rounded-[32px] bg-gradient-to-br from-eco-400 to-eco-700 flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-eco-200 ring-8 ring-white">
                        {formData.name.charAt(0)}
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">{formData.name}</h1>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="px-3 py-1 bg-eco-50 text-eco-600 text-[10px] font-black uppercase tracking-widest rounded-full">Producer</span>
                            <span className="flex items-center gap-1 text-gray-400 text-sm font-medium">
                                <MapPin size={14} /> {formData.address.split(',')[0]}
                            </span>
                        </div>
                    </div>
                </div>
                <button
                    onClick={handleSubmit}
                    className={`btn-eco px-8 py-3 flex items-center gap-2 ${isSaving ? 'opacity-70' : ''}`}
                    disabled={isSaving}
                >
                    {isSaving ? (
                        <CheckCircle2 size={18} className="animate-bounce" />
                    ) : (
                        <Save size={18} />
                    )}
                    {isSaving ? 'Changes Saved' : 'Save Profiles'}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Forms Section */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Personal Info */}
                    <div className="bg-white rounded-[40px] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
                        <div className="p-8 border-b border-gray-50 flex items-center gap-3">
                            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-2xl">
                                <User size={20} />
                            </div>
                            <h2 className="text-xl font-bold text-gray-900">Personal Information</h2>
                        </div>
                        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="w-full bg-gray-50 border border-transparent focus:border-blue-500 focus:bg-white rounded-2xl py-3 px-4 outline-none transition-all font-medium"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                    <input
                                        type="email"
                                        className="w-full bg-gray-100 border border-transparent rounded-2xl py-3 pl-12 pr-4 text-gray-500 font-medium cursor-not-allowed"
                                        value={formData.email}
                                        disabled
                                    />
                                </div>
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Phone Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        type="text"
                                        name="phone"
                                        className="w-full bg-gray-50 border border-transparent focus:border-blue-500 focus:bg-white rounded-2xl py-3 pl-12 pr-4 outline-none transition-all font-medium"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Business Info */}
                    <div className="bg-white rounded-[40px] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
                        <div className="p-8 border-b border-gray-50 flex items-center gap-3">
                            <div className="p-2.5 bg-eco-50 text-eco-600 rounded-2xl">
                                <Building size={20} />
                            </div>
                            <h2 className="text-xl font-bold text-gray-900">Business Details</h2>
                        </div>
                        <div className="p-8 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Entity Name</label>
                                    <input
                                        type="text"
                                        name="businessName"
                                        className="w-full bg-gray-50 border border-transparent focus:border-eco-500 focus:bg-white rounded-2xl py-3 px-4 outline-none transition-all font-medium"
                                        value={formData.businessName}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">GSTIN</label>
                                    <input
                                        type="text"
                                        name="gstin"
                                        className="w-full bg-gray-50 border border-transparent focus:border-eco-500 focus:bg-white rounded-2xl py-3 px-4 outline-none transition-all font-medium"
                                        value={formData.gstin}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Business Type</label>
                                    <select
                                        name="businessType"
                                        className="w-full bg-gray-50 border border-transparent focus:border-eco-500 focus:bg-white rounded-2xl py-3 px-4 outline-none transition-all font-medium appearance-none"
                                        value={formData.businessType}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select Type</option>
                                        <option value="Restaurant">Restaurant</option>
                                        <option value="Factory">Factory</option>
                                        <option value="Office">Office</option>
                                        <option value="Retail">Retail</option>
                                        <option value="Individual">Individual</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Waste Capacity (kg/mo)</label>
                                    <div className="relative">
                                        <Zap className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                        <input
                                            type="number"
                                            name="wasteGenerationCapacity"
                                            className="w-full bg-gray-50 border border-transparent focus:border-eco-500 focus:bg-white rounded-2xl py-3 pl-12 pr-4 outline-none transition-all font-medium"
                                            value={formData.wasteGenerationCapacity}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Full Address</label>
                                <textarea
                                    name="address"
                                    rows="3"
                                    className="w-full bg-gray-50 border border-transparent focus:border-eco-500 focus:bg-white rounded-2xl py-4 px-4 outline-none transition-all font-medium"
                                    value={formData.address}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-8">
                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-[40px] p-8 text-white space-y-6">
                        <div className="flex items-center gap-3">
                            <BadgeCheck className="text-eco-400" size={24} />
                            <h3 className="text-lg font-bold">Verification Status</h3>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Your account is currently <span className="text-eco-400 font-bold">Verified</span>. This allows you to list waste and receive offers from recyclers.
                        </p>
                        <div className="pt-4 border-t border-white/10">
                            <div className="flex justify-between items-center text-sm mb-2">
                                <span className="text-gray-400">Profile Completion</span>
                                <span className="font-bold text-eco-400">95%</span>
                            </div>
                            <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                                <div className="bg-eco-500 h-full w-[95%]" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-[40px] p-8 border border-gray-100 shadow-sm space-y-6">
                        <div className="flex items-center gap-3">
                            <ShieldCheck className="text-blue-500" size={24} />
                            <h3 className="text-lg font-bold">Compliance</h3>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl group cursor-pointer hover:bg-gray-100 transition-all">
                                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                                    <ShieldCheck size={20} />
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs font-black text-gray-900 leading-tight">ISO 14001</p>
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Disposal Cert</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl group cursor-pointer hover:bg-gray-100 transition-all">
                                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-eco-600 group-hover:scale-110 transition-transform">
                                    <Zap size={20} />
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs font-black text-gray-900 leading-tight">ESG Report</p>
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">2023 Summary</p>
                                </div>
                            </div>
                        </div>
                        <button className="w-full py-4 text-xs font-black uppercase tracking-widest text-gray-400 border-2 border-dashed border-gray-100 rounded-2xl hover:border-eco-500 hover:text-eco-600 transition-all">
                            Request Audit
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;

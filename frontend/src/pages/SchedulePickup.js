import React, { useState } from 'react';
import API from '../services/api';
import { Calendar, MapPin, Weight, Trash2, CheckCircle2, Phone } from 'lucide-react';

const SchedulePickup = () => {
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        mobileNumber: '',
        wasteType: 'Plastic',
        date: '',
        estimatedWeight: '',
        description: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Check if user is logged in
            const token = sessionStorage.getItem('token');
            if (!token || token === 'undefined' || token === 'null') {
                alert('Session expired or invalid. Please login again.');
                window.location.href = '/login';
                return;
            }

            await API.post('/pickups', formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSuccess(true);
            setLoading(false);
        } catch (err) {
            alert('Failed to schedule pickup: ' + (err.response?.data?.message || err.message));
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center p-4">
                <div className="bg-white p-12 rounded-3xl shadow-2xl text-center max-w-md w-full animate-fade-in">
                    <div className="w-20 h-20 bg-eco-100 text-eco-600 rounded-full flex items-center justify-center mx-auto mb-8">
                        <CheckCircle2 size={48} />
                    </div>
                    <h2 className="text-3xl font-bold mb-4">Pickup Scheduled!</h2>
                    <p className="text-gray-600 mb-8">Our team will verify the details and assign a transporter shortly. You can track the status in your dashboard.</p>
                    <button
                        onClick={() => window.location.href = '/producer'}
                        className="btn-eco w-full"
                    >
                        Go to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-eco-50 py-20 min-h-screen">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-eco-900 mb-4">Schedule a Waste Pickup</h1>
                    <p className="text-gray-600">Quick, efficient, and eco-friendly waste collection at your doorstep.</p>
                </div>

                <div className="bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-5">
                    <div className="md:col-span-2 bg-eco-600 text-white p-10 flex flex-col justify-between">
                        <div className="space-y-8">
                            <h3 className="text-2xl font-bold">How it Works</h3>
                            <div className="flex gap-4">
                                <div className="text-eco-400 font-black text-2xl">01</div>
                                <p>Fill in the details about your waste and location.</p>
                            </div>
                            <div className="flex gap-4">
                                <div className="text-eco-400 font-black text-2xl">02</div>
                                <p>Transporters bid or get assigned to your request.</p>
                            </div>
                            <div className="flex gap-4">
                                <div className="text-eco-400 font-black text-2xl">03</div>
                                <p>Waste is collected and you earn eco-points!</p>
                            </div>
                        </div>
                        <div className="mt-12 p-6 bg-eco-700 bg-opacity-40 rounded-2xl border border-eco-500">
                            <p className="text-sm italic">"Recycling one ton of paper can save 17 trees, 7,000 gallons of water, and 4,000 kilowatts of energy!"</p>
                        </div>
                    </div>

                    <div className="md:col-span-3 p-10">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Location/Pickup Name</label>
                                <div className="relative">
                                    <Trash2 className="absolute left-3 top-3.5 text-gray-400" size={18} />
                                    <input
                                        name="name"
                                        placeholder="e.g., Office HQ or Home"
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-eco-500 focus:border-transparent outline-none transition-all"
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Detailed Address</label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-3.5 text-gray-400" size={18} />
                                    <input
                                        name="address"
                                        placeholder="Full address for collection"
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-eco-500 focus:border-transparent outline-none transition-all"
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-3.5 text-gray-400" size={18} />
                                    <input
                                        name="mobileNumber"
                                        type="tel"
                                        placeholder="Enter your 10-digit mobile number"
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-eco-500 focus:border-transparent outline-none transition-all"
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Waste Category</label>
                                    <select
                                        name="wasteType"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-eco-500 outline-none transition-all"
                                        onChange={handleChange}
                                    >
                                        <option value="Plastic">Plastic</option>
                                        <option value="Metal">Metal</option>
                                        <option value="Paper">Paper</option>
                                        <option value="Organic">Organic</option>
                                        <option value="E-Waste">E-Waste</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Est. Weight (kg)</label>
                                    <div className="relative">
                                        <Weight className="absolute left-3 top-3.5 text-gray-400" size={18} />
                                        <input
                                            name="estimatedWeight"
                                            type="number"
                                            placeholder="Weight in kg"
                                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-eco-500 outline-none transition-all"
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Date</label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-3.5 text-gray-400" size={18} />
                                    <input
                                        name="date"
                                        type="date"
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-eco-500 outline-none transition-all"
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 bg-eco-600 hover:bg-eco-700 text-white font-bold rounded-xl shadow-lg transition-all transform hover:-translate-y-1 active:scale-95 disabled:opacity-50"
                            >
                                {loading ? 'Processing...' : 'Schedule Now'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SchedulePickup;

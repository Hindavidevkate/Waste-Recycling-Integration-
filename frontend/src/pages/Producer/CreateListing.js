import React, { useState } from 'react';
import { Upload, X, Package, MapPin, Weight, IndianRupee, FileText, CheckCircle2 } from 'lucide-react';
import API from '../../services/api';
import { useNavigate } from 'react-router-dom';

const CreateListing = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        wasteType: '',
        date: '',
        description: '',
        estimatedWeight: '',
        price: ''
    });
    const [selectedImages, setSelectedImages] = useState([]);
    const [imagePreview, setImagePreview] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length + selectedImages.length > 5) {
            alert("You can upload maximum 5 images");
            return;
        }
        const newImages = [...selectedImages, ...files];
        setSelectedImages(newImages);
        const previews = files.map(file => URL.createObjectURL(file));
        setImagePreview([...imagePreview, ...previews]);
    };

    const removeImage = (index) => {
        const newImages = selectedImages.filter((_, i) => i !== index);
        const newPreviews = imagePreview.filter((_, i) => i !== index);
        setSelectedImages(newImages);
        setImagePreview(newPreviews);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const token = sessionStorage.getItem('token');
            const submitData = new FormData();
            Object.keys(formData).forEach(key => {
                submitData.append(key, formData[key]);
            });
            selectedImages.forEach(image => {
                submitData.append('images', image);
            });

            await API.post('/pickups', submitData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });

            navigate('/producer/listings');
        } catch (err) {
            console.error('Failed to create listing:', err);
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-20">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Create New Listing</h1>
                <p className="text-gray-500 mt-1">Provide details about the waste material you'd like to recycle.</p>
            </div>

            <div className="bg-white rounded-[32px] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
                <form onSubmit={handleSubmit} className="divide-y divide-gray-50">
                    {/* Basic Info */}
                    <div className="p-8 space-y-6">
                        <div className="flex items-center gap-2 text-eco-600 font-bold uppercase tracking-widest text-xs mb-2">
                            <FileText size={16} />
                            Basic Information
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 ml-1">Contact Name</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        name="name"
                                        className="w-full bg-gray-50 border border-transparent focus:border-eco-500 focus:bg-white rounded-2xl py-3 px-4 outline-none transition-all font-medium"
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 ml-1">Pickup Date</label>
                                <div className="relative">
                                    <input
                                        type="date"
                                        name="date"
                                        className="w-full bg-gray-50 border border-transparent focus:border-eco-500 focus:bg-white rounded-2xl py-3 px-4 outline-none transition-all font-medium"
                                        value={formData.date}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 ml-1">Pickup Address</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-4 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    name="address"
                                    className="w-full bg-gray-50 border border-transparent focus:border-eco-500 focus:bg-white rounded-2xl py-3 pl-12 pr-4 outline-none transition-all font-medium"
                                    placeholder="Full pickup location address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {/* Waste Details */}
                    <div className="p-8 space-y-6">
                        <div className="flex items-center gap-2 text-eco-600 font-bold uppercase tracking-widest text-xs mb-2">
                            <Package size={16} />
                            Waste Details
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 ml-1">Waste Type</label>
                                <select
                                    name="wasteType"
                                    className="w-full bg-gray-50 border border-transparent focus:border-eco-500 focus:bg-white rounded-2xl py-3 px-4 outline-none transition-all font-medium appearance-none"
                                    value={formData.wasteType}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Category</option>
                                    <option value="Plastic">Plastic</option>
                                    <option value="Metal">Metal</option>
                                    <option value="Paper">Paper</option>
                                    <option value="Glass">Glass</option>
                                    <option value="Electronic">Electronic</option>
                                    <option value="Organic">Organic</option>
                                    <option value="Mixed">Mixed</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 ml-1">Est. Weight (kg)</label>
                                <div className="relative">
                                    <Weight className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        type="number"
                                        name="estimatedWeight"
                                        className="w-full bg-gray-50 border border-transparent focus:border-eco-500 focus:bg-white rounded-2xl py-3 pl-12 pr-4 outline-none transition-all font-medium"
                                        placeholder="e.g. 50"
                                        value={formData.estimatedWeight}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 ml-1">Expected Price (₹)</label>
                                <div className="relative">
                                    <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        type="number"
                                        name="price"
                                        className="w-full bg-gray-50 border border-transparent focus:border-eco-500 focus:bg-white rounded-2xl py-3 pl-12 pr-4 outline-none transition-all font-medium"
                                        placeholder="Desired amount"
                                        value={formData.price}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 ml-1">Detailed Description (Optional)</label>
                            <textarea
                                name="description"
                                rows="4"
                                className="w-full bg-gray-50 border border-transparent focus:border-eco-500 focus:bg-white rounded-2xl py-4 px-4 outline-none transition-all font-medium"
                                placeholder="Describe the quality, condition or any special instructions..."
                                value={formData.description}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {/* Media Upload */}
                    <div className="p-8 space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-eco-600 font-bold uppercase tracking-widest text-xs">
                                <Upload size={16} />
                                Media & Photos
                            </div>
                            <span className="text-[10px] font-black uppercase text-gray-400 tracking-tighter bg-gray-50 px-2 py-1 rounded-md">Max 5 Images</span>
                        </div>

                        <div className="flex flex-wrap gap-4">
                            {imagePreview.map((preview, index) => (
                                <div key={index} className="relative group w-24 h-24 rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                                    <img src={preview} alt="Upload Preview" className="w-full h-full object-cover" />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(index)}
                                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            ))}

                            {imagePreview.length < 5 && (
                                <label className="w-24 h-24 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-eco-500 hover:bg-eco-50 transition-all text-gray-400 hover:text-eco-600">
                                    <Upload size={20} />
                                    <span className="text-[10px] font-bold">Add Photo</span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        className="hidden"
                                        onChange={handleImageChange}
                                    />
                                </label>
                            )}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="p-8 bg-gray-50/50 flex items-center justify-end gap-4">
                        <button
                            type="button"
                            onClick={() => navigate('/producer/listings')}
                            className="px-8 py-3 text-sm font-bold text-gray-500 hover:text-gray-700 transition-colors"
                        >
                            Discard
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`btn-eco px-10 py-3 flex items-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {isSubmitting ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Creating...
                                </>
                            ) : (
                                <>
                                    <CheckCircle2 size={18} />
                                    Publish Listing
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateListing;

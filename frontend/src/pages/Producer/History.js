import React, { useState, useEffect, useCallback } from 'react';
import { Star, Package, IndianRupee, Calendar, X, MessageSquare, ShieldCheck, Weight, CreditCard } from 'lucide-react';
import API, { BASE_URL } from '../../services/api';

const History = () => {
    const [completedListings, setCompletedListings] = useState([]);
    const [showReviewModal, setShowReviewModal] = useState(false);
    const [selectedPickup, setSelectedPickup] = useState(null);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchData = useCallback(async () => {
        try {
            const token = sessionStorage.getItem('token');
            const res = await API.get('/pickups', {
                headers: { Authorization: `Bearer ${token}` }
            });
            const completed = res.data.filter(p => p.status === 'completed');
            setCompletedListings(completed);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching history:', err);
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const openReviewModal = (pickup) => {
        setSelectedPickup(pickup);
        setShowReviewModal(true);
    };

    const submitReview = async () => {
        if (rating === 0) return alert("Please select a rating");
        try {
            const token = sessionStorage.getItem('token');
            await API.post('/reviews', {
                pickupId: selectedPickup._id,
                rating,
                comment
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setShowReviewModal(false);
            setRating(0);
            setComment('');
            fetchData();
        } catch (err) {
            console.error('Failed to submit review:', err);
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="w-12 h-12 border-4 border-eco-200 border-t-eco-600 rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="space-y-8 animate-fade-in pb-20">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Pickup History</h1>
                <p className="text-gray-500 mt-1">Review your completed waste pickups and leave feedback.</p>
            </div>

            {completedListings.length === 0 ? (
                <div className="bg-white rounded-[32px] p-16 text-center border border-gray-100 shadow-sm">
                    <div className="w-24 h-24 bg-eco-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShieldCheck size={40} className="text-eco-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">No history found</h2>
                    <p className="text-gray-500 max-w-sm mx-auto">Once you complete waste pickups, they will appear here for your records.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {completedListings.map(pickup => (
                        <div key={pickup._id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300">
                            <div className="relative h-44 bg-gray-100">
                                {pickup.images && pickup.images.length > 0 ? (
                                    <img
                                        src={`${BASE_URL}${pickup.images[0]}`}
                                        alt={pickup.wasteType}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-300 bg-gray-50">
                                        <Package size={40} />
                                    </div>
                                )}
                                <div className="absolute top-4 right-4">
                                    <span className="bg-eco-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                                        Completed
                                    </span>
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">{pickup.wasteType}</h3>

                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-400 font-medium flex items-center gap-2">
                                            <Weight size={14} /> Weight
                                        </span>
                                        <span className="text-gray-900 font-bold">{pickup.estimatedWeight} kg</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-400 font-medium flex items-center gap-2">
                                            <IndianRupee size={14} /> Price
                                        </span>
                                        <span className="text-eco-600 font-black">₹{pickup.price}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-400 font-medium flex items-center gap-2">
                                            <Calendar size={14} /> Date
                                        </span>
                                        <span className="text-gray-900 font-bold">{new Date(pickup.date).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-50">
                                        <span className="text-gray-400 font-medium">Payment Status</span>
                                        {pickup.isPaid ? (
                                            <span className="text-green-600 font-black flex items-center gap-1">
                                                <CreditCard size={14} /> Paid
                                            </span>
                                        ) : (
                                            <span className="text-amber-500 font-bold italic">Processing</span>
                                        )}
                                    </div>
                                </div>

                                <button
                                    onClick={() => openReviewModal(pickup)}
                                    className="w-full py-3 bg-gray-900 text-white font-bold rounded-2xl hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                                >
                                    <Star size={18} className="text-amber-400" />
                                    Rate Transporter
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Review Modal */}
            {showReviewModal && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-fade-in text-left">
                    <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={() => setShowReviewModal(false)} />
                    <div className="relative bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden animate-slide-up">
                        <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-10 text-white">
                            <button
                                onClick={() => setShowReviewModal(false)}
                                className="absolute top-8 right-8 text-gray-400 hover:text-white transition-colors"
                            >
                                <X size={24} />
                            </button>
                            <h2 className="text-3xl font-black mb-2">Rate Service</h2>
                            <p className="text-gray-400 font-medium">How was your experience with the transport?</p>
                        </div>

                        <div className="p-10 space-y-8">
                            <div className="flex justify-center gap-3">
                                {[1, 2, 3, 4, 5].map(star => (
                                    <button
                                        key={star}
                                        onClick={() => setRating(star)}
                                        className="transform hover:scale-125 transition-all duration-300 active:scale-95"
                                    >
                                        <Star
                                            size={48}
                                            fill={star <= rating ? '#fbbf24' : 'none'}
                                            stroke={star <= rating ? '#fbbf24' : '#e5e7eb'}
                                            className={star <= rating ? 'drop-shadow-[0_0_15px_rgba(251,191,36,0.5)]' : ''}
                                        />
                                    </button>
                                ))}
                            </div>

                            <div className="space-y-3">
                                <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1 flex items-center gap-2">
                                    <MessageSquare size={14} /> Your Feedback
                                </label>
                                <textarea
                                    className="w-full bg-gray-50 border border-transparent focus:border-gray-200 focus:bg-white rounded-3xl py-5 px-6 outline-none transition-all font-medium text-gray-900 min-h-[120px]"
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                    placeholder="Tell us what went well or how we can improve..."
                                />
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={() => setShowReviewModal(false)}
                                    className="flex-1 py-4 text-gray-900 font-black text-sm uppercase tracking-widest hover:bg-gray-50 rounded-2xl transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={submitReview}
                                    className="flex-[2] py-4 bg-eco-600 text-white font-black text-sm uppercase tracking-widest rounded-2xl shadow-xl shadow-eco-900/20 hover:bg-eco-700 hover:-translate-y-1 transition-all"
                                >
                                    Submit Review
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default History;

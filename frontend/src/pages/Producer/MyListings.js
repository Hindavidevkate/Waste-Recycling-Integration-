import React, { useState, useEffect } from 'react';
import { Eye, CheckCircle, Package, MapPin, Weight, IndianRupee, Calendar, AlertCircle, X, Check, MessageSquare } from 'lucide-react';
import API, { BASE_URL } from '../../services/api';

const MyListings = () => {
    const [listings, setListings] = useState([]);
    const [selectedListing, setSelectedListing] = useState(null);
    const [bids, setBids] = useState([]);
    const [offers, setOffers] = useState([]);
    const [showBidsModal, setShowBidsModal] = useState(false);
    const [showOffersModal, setShowOffersModal] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchListings();
    }, []);

    const fetchListings = async () => {
        try {
            const token = sessionStorage.getItem('token');
            const res = await API.get('/pickups', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setListings(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching listings:', err);
            setLoading(false);
        }
    };

    const viewBids = async (listing) => {
        setSelectedListing(listing);
        try {
            const token = sessionStorage.getItem('token');
            const res = await API.get(`/bids/${listing._id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setBids(res.data);
            setShowBidsModal(true);
        } catch (err) {
            console.error('Error fetching bids:', err);
        }
    };

    const viewOffers = async (listing) => {
        setSelectedListing(listing);
        try {
            const token = sessionStorage.getItem('token');
            const res = await API.get(`/pickups/${listing._id}/offers`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setOffers(res.data);
            setShowOffersModal(true);
        } catch (err) {
            console.error('Failed to fetch offers:', err);
        }
    };

    const acceptOffer = async (offerId) => {
        try {
            const token = sessionStorage.getItem('token');
            await API.patch(`/pickups/${selectedListing._id}/accept-offer/${offerId}`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setShowOffersModal(false);
            fetchListings();
        } catch (err) {
            console.error('Failed to accept deal:', err);
        }
    };

    const acceptBid = async (bidId) => {
        try {
            const token = sessionStorage.getItem('token');
            await API.put(`/bids/${bidId}/accept`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setShowBidsModal(false);
            fetchListings();
        } catch (err) {
            console.error('Failed to accept bid:', err);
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
                <h1 className="text-3xl font-bold text-gray-900">My Listings</h1>
                <p className="text-gray-500 mt-1">Manage your active waste listings and review platform offers.</p>
            </div>

            {listings.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Package size={32} className="text-gray-300" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">No listings yet</h2>
                    <p className="text-gray-500 max-w-xs mx-auto mb-8">You haven't posted any waste listings yet. Start recycling today!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {listings.map(listing => (
                        <div key={listing._id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                            <div className="relative h-48 overflow-hidden bg-gray-100">
                                {listing.images && listing.images.length > 0 ? (
                                    <img
                                        src={`${BASE_URL}${listing.images[0]}`}
                                        alt={listing.wasteType}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                                        <Package size={48} />
                                    </div>
                                )}
                                <div className="absolute top-4 left-4">
                                    <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full backdrop-blur-md shadow-lg ${listing.status === 'completed' ? 'bg-eco-600/90 text-white' :
                                            listing.status === 'pending' ? 'bg-amber-500/90 text-white' :
                                                'bg-blue-600/90 text-white'
                                        }`}>
                                        {listing.status}
                                    </span>
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-4 line-clamp-1">{listing.wasteType}</h3>

                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center gap-3 text-sm text-gray-500 font-medium">
                                        <MapPin size={16} className="text-gray-400 shrink-0" />
                                        <span className="line-clamp-1">{listing.address}</span>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                                            <Weight size={16} className="text-gray-400 shrink-0" />
                                            {listing.estimatedWeight} kg
                                        </div>
                                        <div className="flex items-center gap-2 text-sm font-bold text-eco-600">
                                            <IndianRupee size={16} className="shrink-0" />
                                            {listing.price}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-gray-400">
                                        <Calendar size={16} className="shrink-0" />
                                        {new Date(listing.date).toLocaleDateString()}
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-gray-50">
                                    {listing.status === 'pending' && (
                                        <button
                                            onClick={() => viewOffers(listing)}
                                            className="w-full py-3 bg-amber-50 text-amber-600 font-bold rounded-2xl hover:bg-amber-100 transition-colors flex items-center justify-center gap-2 group/btn"
                                        >
                                            <MessageSquare size={18} className="group-hover/btn:scale-110 transition-transform" />
                                            Recycler Deals
                                        </button>
                                    )}

                                    {listing.status === 'awaiting-transport' && (
                                        <button
                                            onClick={() => viewBids(listing)}
                                            className="w-full py-3 bg-eco-50 text-eco-600 font-bold rounded-2xl hover:bg-eco-100 transition-colors flex items-center justify-center gap-2 group/btn"
                                        >
                                            <Eye size={18} className="group-hover/btn:scale-110 transition-transform" />
                                            Transporter Bids
                                        </button>
                                    )}

                                    {(listing.status !== 'pending' && listing.status !== 'awaiting-transport') && (
                                        <button className="w-full py-3 bg-gray-50 text-gray-400 font-bold rounded-2xl cursor-default flex items-center justify-center gap-2">
                                            <CheckCircle size={18} />
                                            Booking Active
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Recycler Offers Modal */}
            {showOffersModal && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-fade-in">
                    <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setShowOffersModal(false)} />
                    <div className="relative bg-white w-full max-w-xl rounded-[32px] shadow-2xl overflow-hidden animate-slide-up">
                        <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-8 text-white relative">
                            <button
                                onClick={() => setShowOffersModal(false)}
                                className="absolute top-6 right-6 p-2 hover:bg-white/20 rounded-full transition-colors"
                            >
                                <X size={24} />
                            </button>
                            <h2 className="text-2xl font-black mb-2">Recycler Deals</h2>
                            <p className="text-amber-100 font-medium">{selectedListing?.wasteType} ({selectedListing?.estimatedWeight}kg)</p>
                        </div>

                        <div className="p-8 max-h-[60vh] overflow-y-auto">
                            {offers.length === 0 ? (
                                <div className="py-12 text-center text-gray-400">
                                    <AlertCircle size={48} className="mx-auto mb-4" />
                                    <p className="font-bold">No offers yet</p>
                                    <p className="text-sm">Wait for recyclers to review your listing.</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {offers.map(offer => (
                                        <div key={offer._id} className="p-6 bg-gray-50 rounded-3xl border border-gray-100 hover:ring-2 hover:ring-amber-500/20 transition-all">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h3 className="font-black text-gray-900">{offer.recyclerId?.name || 'Authorized Recycler'}</h3>
                                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Certified Recycler</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-xl font-black text-amber-600 flex items-center justify-end">
                                                        <IndianRupee size={18} /> {offer.price}
                                                    </p>
                                                    <p className="text-[10px] text-gray-400 font-bold">Total Bid</p>
                                                </div>
                                            </div>
                                            {offer.message && (
                                                <div className="bg-white p-3 rounded-xl border border-gray-200 mb-6 relative">
                                                    <p className="text-sm italic text-gray-600 italic">"{offer.message}"</p>
                                                </div>
                                            )}
                                            {offer.status === 'pending' && (
                                                <button
                                                    onClick={() => acceptOffer(offer._id)}
                                                    className="w-full py-3 bg-amber-600 text-white font-bold rounded-xl hover:bg-amber-700 transition-all shadow-lg shadow-amber-900/10 flex items-center justify-center gap-2"
                                                >
                                                    <Check size={18} /> Accept Deal
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Transporter Bids Modal */}
            {showBidsModal && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-fade-in">
                    <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setShowBidsModal(false)} />
                    <div className="relative bg-white w-full max-w-xl rounded-[32px] shadow-2xl overflow-hidden animate-slide-up">
                        <div className="bg-gradient-to-br from-eco-600 to-eco-800 p-8 text-white relative">
                            <button
                                onClick={() => setShowBidsModal(false)}
                                className="absolute top-6 right-6 p-2 hover:bg-white/20 rounded-full transition-colors"
                            >
                                <X size={24} />
                            </button>
                            <h2 className="text-2xl font-black mb-2">Transport Bids</h2>
                            <p className="text-eco-100 font-medium">{selectedListing?.wasteType} ({selectedListing?.estimatedWeight}kg)</p>
                        </div>

                        <div className="p-8 max-h-[60vh] overflow-y-auto">
                            {bids.length === 0 ? (
                                <div className="py-12 text-center text-gray-400">
                                    <AlertCircle size={48} className="mx-auto mb-4" />
                                    <p className="font-bold">No bids yet</p>
                                    <p className="text-sm">Wait for transporters to bid on this job.</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {bids.map(bid => (
                                        <div key={bid._id} className="p-6 bg-gray-50 rounded-3xl border border-gray-100 hover:ring-2 hover:ring-eco-500/20 transition-all">
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center font-bold text-eco-600">
                                                        {bid.transporterId?.name.charAt(0) || 'T'}
                                                    </div>
                                                    <div>
                                                        <h3 className="font-black text-gray-900">{bid.transporterId?.name || 'Verified Transporter'}</h3>
                                                        <p className="text-xs text-eco-600 font-bold lowercase tracking-wider flex items-center gap-1">
                                                            <div className="w-1 h-1 bg-eco-500 rounded-full" /> 4.9 Rating
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-xl font-black text-gray-900 flex items-center justify-end">
                                                        <IndianRupee size={18} /> {bid.price}
                                                    </p>
                                                    <p className="text-[10px] text-gray-400 font-bold uppercase">Transport Charge</p>
                                                </div>
                                            </div>
                                            {bid.message && (
                                                <p className="text-sm text-gray-500 bg-white p-3 rounded-xl border border-gray-100 mb-6 italic italic">"{bid.message}"</p>
                                            )}
                                            {bid.status === 'pending' ? (
                                                <button
                                                    onClick={() => acceptBid(bid._id)}
                                                    className="w-full py-3 bg-eco-600 text-white font-bold rounded-xl hover:bg-eco-700 transition-all shadow-lg shadow-eco-900/10 flex items-center justify-center gap-2"
                                                >
                                                    <Check size={18} /> Confirm Transport
                                                </button>
                                            ) : (
                                                <div className="w-full py-3 bg-green-100 text-green-700 font-bold rounded-xl flex items-center justify-center gap-2">
                                                    <CheckCircle size={18} /> Bid Accepted
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyListings;

import React, { useState } from 'react';
import { CreditCard, ShieldCheck, X, CheckCircle2, Loader2, IndianRupee } from 'lucide-react';
import API from '../services/api';

const PaymentGateway = ({ isOpen, onClose, amount, pickupId, recipientType, onPaymentSuccess }) => {
    const [step, setStep] = useState('selection'); // selection, processing, success
    const [paymentMethod, setPaymentMethod] = useState('');
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleMockPayment = async () => {
        setLoading(true);
        setStep('processing');

        try {
            const token = sessionStorage.getItem('token');
            // 1. Create intent
            const intentRes = await API.post('/payments/create-intent', { pickupId, recipientType }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            // 2. Simulate network delay for "WOW" effect
            await new Promise(resolve => setTimeout(resolve, 2500));

            // 3. Confirm payment
            await API.post('/payments/confirm', {
                pickupId,
                paymentId: 'PYMT_' + Math.random().toString(36).substr(2, 9).toUpperCase(),
                orderId: intentRes.data.orderId,
                recipientType
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setStep('success');
            setTimeout(() => {
                onPaymentSuccess();
                onClose();
            }, 2000);
        } catch (err) {
            console.error('Payment failed:', err);
            alert('Payment failed. Please try again.');
            setStep('selection');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2.5rem] shadow-2xl w-full max-w-md overflow-hidden animate-slide-up relative">

                {step !== 'processing' && (
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 text-white/60 transition-colors"
                    >
                        <X size={20} />
                    </button>
                )}

                <div className="p-8">
                    {step === 'selection' && (
                        <>
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-3 bg-eco-500 rounded-2xl text-white shadow-lg shadow-eco-500/30">
                                    <IndianRupee size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">Secure Checkout</h3>
                                    <p className="text-white/60 text-sm">Paying {recipientType}: ₹{amount}</p>
                                </div>
                            </div>

                            <div className="space-y-4 mb-8">
                                <div
                                    onClick={() => setPaymentMethod('card')}
                                    className={`p-5 rounded-2xl border-2 transition-all cursor-pointer ${paymentMethod === 'card' ? 'border-eco-500 bg-eco-500/10' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
                                >
                                    <div className="flex items-center gap-4">
                                        <CreditCard className={paymentMethod === 'card' ? 'text-eco-400' : 'text-white/40'} />
                                        <div>
                                            <p className="font-bold text-white">Credit / Debit Card</p>
                                            <p className="text-xs text-white/40">Visa, Mastercard, RuPay</p>
                                        </div>
                                    </div>
                                </div>

                                <div
                                    onClick={() => setPaymentMethod('upi')}
                                    className={`p-5 rounded-2xl border-2 transition-all cursor-pointer ${paymentMethod === 'upi' ? 'border-eco-500 bg-eco-500/10' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="text-white font-black italic">UPI</div>
                                        <div>
                                            <p className="font-bold text-white">UPI Transfer</p>
                                            <p className="text-xs text-white/40">GPay, PhonePe, Paytm</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={handleMockPayment}
                                disabled={!paymentMethod || loading}
                                className="w-full py-4 bg-eco-500 hover:bg-eco-400 text-white font-bold rounded-2xl shadow-xl shadow-eco-500/25 transition-all transform hover:-translate-y-1 active:scale-95 disabled:opacity-50 disabled:transform-none"
                            >
                                Pay ₹{amount} Now
                            </button>

                            <div className="flex items-center justify-center gap-2 mt-6 text-white/40 text-[10px] uppercase font-bold tracking-widest">
                                <ShieldCheck size={14} />
                                SSL Secured & Encrypted
                            </div>
                        </>
                    )}

                    {step === 'processing' && (
                        <div className="py-12 flex flex-col items-center text-center">
                            <div className="relative mb-8">
                                <div className="absolute inset-0 bg-eco-500/20 rounded-full blur-2xl animate-pulse"></div>
                                <Loader2 size={64} className="text-eco-400 animate-spin relative" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Processing Payment</h3>
                            <p className="text-white/60">Verifying transaction details with your bank...</p>
                        </div>
                    )}

                    {step === 'success' && (
                        <div className="py-12 flex flex-col items-center text-center">
                            <div className="w-20 h-20 bg-green-500 text-white rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-green-500/40 animate-bounce">
                                <CheckCircle2 size={48} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Payment Successful!</h3>
                            <p className="text-white/60">Transaction completed. Both you and the Producer will receive a confirmation.</p>
                        </div>
                    )}
                </div>

                {/* Glassy reflection effect */}
                <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/5 to-transparent pointer-events-none"></div>
            </div>
        </div>
    );
};

export default PaymentGateway;

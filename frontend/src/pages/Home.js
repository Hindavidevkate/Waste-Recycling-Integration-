import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Recycle,
  Truck,
  Coins,
  ShieldCheck,
  BarChart3,
  Trash2,
  FileText,
  Zap
} from 'lucide-react';

const Home = () => {
  const wasteCategories = [
    { name: 'Plastic', icon: <Recycle className="text-blue-500" />, desc: 'Bottles, containers, and packaging materials.' },
    { name: 'Metal', icon: <ShieldCheck className="text-gray-500" />, desc: 'Aluminum cans, scrap metal, and appliances.' },
    { name: 'Paper', icon: <FileText className="text-yellow-600" />, desc: 'Cardboard, newspapers, and office paper.' },
    { name: 'Organic', icon: <Trash2 className="text-green-600" />, desc: 'Food waste, garden clippings, and compostables.' },
    { name: 'E-Waste', icon: <Zap className="text-purple-500" />, desc: 'Electronics, batteries, and old appliances.' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden bg-eco-950">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-eco-950 via-eco-900/80 to-transparent z-10" />
          <img
            src="https://images.unsplash.com/photo-1532996122724-e3c8c622b29b?auto=format&fit=crop&q=80&w=2070"
            alt="Nature"
            className="w-full h-full object-cover opacity-40 scale-105 animate-pulse-slow"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="max-w-3xl animate-slide-up">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
              Revolutionizing <span className="text-eco-400">Waste</span> Management
            </h1>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
              EcoCycle is a smart platform connecting producers, transporters, and recyclers to build a sustainable future. Schedule pickups, earn rewards, and track your impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/schedule-pickup" className="btn-eco text-center flex items-center justify-center gap-2">
                Schedule a Pickup <ArrowRight size={20} />
              </Link>
              <Link to="/register" className="px-6 py-3 bg-white hover:bg-gray-100 text-eco-900 font-semibold rounded-lg transition-all text-center">
                Join our Network
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Waste Categories */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Waste Categories</h2>
            <div className="w-20 h-1.5 bg-eco-500 mx-auto rounded-full" />
            <p className="mt-6 text-gray-600 max-w-2xl mx-auto uppercase tracking-widest text-sm">We handle all types of recyclable materials</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {wasteCategories.map((cat, idx) => (
              <div key={idx} className="group p-8 rounded-2xl border border-gray-100 hover:border-eco-200 hover:shadow-xl transition-all duration-300 text-center flex flex-col items-center">
                <div className="mb-6 p-4 bg-gray-50 rounded-2xl group-hover:eco-gradient group-hover:text-white transition-all transform group-hover:scale-110">
                  {React.cloneElement(cat.icon, { size: 32 })}
                </div>
                <h3 className="text-xl font-bold mb-3">{cat.name}</h3>
                <p className="text-gray-500 text-sm">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reward Points System */}
      <section className="py-24 bg-eco-50 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-eco-100 text-eco-700 text-sm font-semibold uppercase tracking-wider">
                <Coins size={16} /> Earn while you recycle
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">Reward Points & <br /><span className="text-eco-600">Eco-Trophies</span></h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                For every kilogram of waste recycled through EcoCycle, you earn points that can be redeemed for rewards, discounts with partners, or donated to environmental causes.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                  <div className="p-3 bg-eco-100 rounded-lg text-eco-600"><Coins size={24} /></div>
                  <div>
                    <h4 className="font-bold">Point Accrual</h4>
                    <p className="text-sm text-gray-500">Earn 10 points per kg</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                  <div className="p-3 bg-eco-100 rounded-lg text-eco-600"><BarChart3 size={24} /></div>
                  <div>
                    <h4 className="font-bold">Real-time Tracking</h4>
                    <p className="text-sm text-gray-500">Monitor your savings</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="w-full aspect-square bg-white rounded-[3rem] shadow-2xl rotate-3 relative overflow-hidden group">
                <img
                  src="/images/eco_rewards.png"
                  alt="Rewards"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              {/* Floating Stat Card */}
              <div className="absolute -bottom-4 -left-4 bg-white p-6 rounded-2xl shadow-2xl flex items-center gap-4 animate-bounce-slow">
                <div className="w-12 h-12 rounded-full bg-eco-600 flex items-center justify-center text-white">
                  <Truck size={24} />
                </div>
                <div>
                  <p className="text-2xl font-bold">5,240</p>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Successful Pickups</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-16 underline decoration-eco-500 decoration-8 underline-offset-8">How it Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="text-3xl font-black text-gray-100 mb-[-1.5rem] select-none">01</div>
              <h3 className="text-2xl font-bold">Smart Scheduling</h3>
              <p className="text-gray-500">Use our AI-optimized dashboard to schedule your pickups at your convenience.</p>
            </div>
            <div className="space-y-4">
              <div className="text-3xl font-black text-gray-100 mb-[-1.5rem] select-none">02</div>
              <h3 className="text-2xl font-bold">Seamless Logistics</h3>
              <p className="text-gray-500">Verified transporters compete for your jobs, ensuring the best rates and service.</p>
            </div>
            <div className="space-y-4">
              <div className="text-3xl font-black text-gray-100 mb-[-1.5rem] select-none">03</div>
              <h3 className="text-2xl font-bold">Impact Analytics</h3>
              <p className="text-gray-500">Get detailed reports on your environmental contribution and carbon footprint reduction.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 eco-gradient overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-8">Ready to Start Your Sustainability Journey?</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/register" className="px-8 py-4 bg-white text-eco-700 font-bold rounded-xl shadow-xl hover:bg-gray-50 transition-all transform hover:-translate-y-1">
              Create Free Account
            </Link>
            <Link to="/services" className="px-8 py-4 bg-eco-800 text-white font-bold rounded-xl border border-eco-400 hover:bg-eco-900 transition-all transform hover:-translate-y-1">
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
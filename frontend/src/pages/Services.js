import React from 'react';
import { Truck, Factory, BarChart3, Recycle, ShieldCheck, Zap } from 'lucide-react';

const Services = () => {
    const services = [
        { title: 'Business Waste Collection', desc: 'Customized pickup schedules and logistics for factories, restaurants, and offices.', icon: <Factory size={40} /> },
        { title: 'Residential Recycling', desc: 'Scheduled home collection services for paper, plastic, and electronic waste.', icon: <Truck size={40} /> },
        { title: 'E-Waste Processing', desc: 'Secure and eco-friendly dismantling and recycling of electronic components.', icon: <Zap size={40} /> },
        { title: 'Analytics & Reporting', desc: 'Detailed sustainability reports for businesses to track their CSR goals.', icon: <BarChart3 size={40} /> },
        { title: 'Resource Integration', desc: 'Direct connection to verified recyclers ensuring best market value for waste.', icon: <Recycle size={40} /> },
        { title: 'Compliance Support', desc: 'Ensuring all waste management processes meet local and national environmental standards.', icon: <ShieldCheck size={40} /> },
    ];

    return (
        <div className="bg-white">
            <div className="bg-eco-gradient py-24 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Our Services</h1>
                    <p className="text-xl text-eco-100 max-w-2xl mx-auto">Providing end-to-end solutions for a circular economy.</p>
                </div>
            </div>

            <div className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {services.map((service, idx) => (
                        <div key={idx} className="p-10 bg-white border border-gray-100 rounded-3xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
                            <div className="mb-8 text-eco-600 group-hover:text-eco-500 transition-colors">{service.icon}</div>
                            <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                            <p className="text-gray-500 leading-relaxed">{service.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-eco-50 py-20">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-8">Need a Custom Solution for your Enterprise?</h2>
                    <p className="text-gray-600 mb-10">We offer specialized plans for large scale waste producers with dedicated accounts and logistics support.</p>
                    <button className="btn-eco px-10">Contact our Sales Team</button>
                </div>
            </div>
        </div>
    );
};

export default Services;

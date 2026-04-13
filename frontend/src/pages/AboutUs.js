import React from 'react';
import { Target, Heart, Eye, Users } from 'lucide-react';

const AboutUs = () => {
    return (
        <div className="bg-white">
            {/* Header */}
            <div className="bg-eco-50 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-eco-900 mb-4">About EcoCycle</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">We are building a more sustainable future by bridging the gap between waste generation and professional recycling.</p>
                </div>
            </div>

            {/* Mission/Vision */}
            <div className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div>
                            <img
                                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000"
                                alt="Sustainability"
                                className="rounded-3xl shadow-2xl"
                            />
                        </div>
                        <div className="space-y-12">
                            <div className="flex gap-6">
                                <div className="p-4 bg-eco-100 text-eco-600 rounded-2xl shrink-0"><Target size={32} /></div>
                                <div>
                                    <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
                                    <p className="text-gray-600">To simplify and incentivize recycling for every individual and business, ensuring that no recyclable waste ends up in landfills.</p>
                                </div>
                            </div>
                            <div className="flex gap-6">
                                <div className="p-4 bg-eco-100 text-eco-600 rounded-2xl shrink-0"><Eye size={32} /></div>
                                <div>
                                    <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
                                    <p className="text-gray-600">To become the world's most trusted and efficient digital infrastructure for the circular economy.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Values */}
            <div className="bg-gray-50 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
                    <div className="w-16 h-1 bg-eco-500 mx-auto" />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: 'Innovation', icon: <Target />, desc: 'Constantly seeking better ways to handle logistics and data in the recycling process.' },
                        { title: 'Community', icon: <Users />, desc: 'Working together with waste producers, transporters, and recyclers to build a network.' },
                        { title: 'Transparency', icon: <Heart />, desc: 'Complete tracking of waste from collection to the final recycling stage.' },
                    ].map((val, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                            <div className="mb-6 w-16 h-16 bg-eco-50 mx-auto rounded-full flex items-center justify-center text-eco-600">{val.icon}</div>
                            <h4 className="text-xl font-bold mb-3">{val.title}</h4>
                            <p className="text-gray-500">{val.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AboutUs;

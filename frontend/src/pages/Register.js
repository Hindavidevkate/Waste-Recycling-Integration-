import React, { useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";
import { User, Mail, Lock, Phone, MapPin, Recycle, Briefcase, Truck, ArrowRight } from "lucide-react";

function Register() {
  const [formData, setFormData] = useState({
    name: "", email: "", password: "",
    role: "producer", phone: "", address: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await API.post("/auth/register", formData);
      sessionStorage.setItem("token", res.data.token);
      sessionStorage.setItem("user", JSON.stringify(res.data.user));
      const role = res.data.user.role;
      if (role === "admin") window.location.href = "/admin";
      else if (role === "producer") window.location.href = "/producer";
      else if (role === "transporter") window.location.href = "/transporter";
      else if (role === "recycler" || role === "buyer") window.location.href = "/recycler";
      else window.location.href = "/";
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
      setLoading(false);
    }
  };

  const roles = [
    { value: 'producer', label: 'Producer', icon: <Briefcase size={20} />, desc: 'I have waste to recycle' },
    { value: 'recycler', label: 'Recycler', icon: <Recycle size={20} />, desc: 'I want to procure waste' },
    { value: 'transporter', label: 'Transporter', icon: <Truck size={20} />, desc: 'I handle waste logistics' },
  ];

  return (
    <div className="min-h-screen bg-eco-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-4xl w-full bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-100">

        {/* Left Side: Branding/Info */}
        <div className="md:w-1/3 eco-gradient p-10 text-white flex flex-col justify-between">
          <div>
            <div className="bg-white/20 p-3 rounded-2xl w-max mb-6 backdrop-blur-md">
              <Recycle size={32} />
            </div>
            <h2 className="text-3xl font-bold mb-4">Start Your Eco-Journey</h2>
            <p className="text-eco-100 leading-relaxed">Join a network of thousands dedicated to a cleaner, greener planet through smart waste management.</p>
          </div>
          <div className="hidden md:block">
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-sm font-medium">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">1</div>
                <span>Create your profile</span>
              </div>
              <div className="flex items-center gap-4 text-sm font-medium">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">2</div>
                <span>Choose your role</span>
              </div>
              <div className="flex items-center gap-4 text-sm font-medium">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">3</div>
                <span>Start integrating</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="md:w-2/3 p-8 sm:p-12">
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
            <p className="text-gray-500 mt-2">Already part of EcoCycle? <Link to="/login" className="text-eco-600 font-semibold hover:underline">Log in here</Link></p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm animate-fade-in">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="relative">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 mb-2 block">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 text-gray-300" size={18} />
                  <input name="name" placeholder="John Doe" required className="auth-input pl-10 w-full" onChange={handleChange} />
                </div>
              </div>
              <div className="relative">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 mb-2 block">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 text-gray-300" size={18} />
                  <input name="email" type="email" placeholder="john@example.com" required className="auth-input pl-10 w-full" onChange={handleChange} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="relative">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 mb-2 block">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 text-gray-300" size={18} />
                  <input name="password" type="password" placeholder="••••••••" required className="auth-input pl-10 w-full" onChange={handleChange} />
                </div>
              </div>
              <div className="relative">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 mb-2 block">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 text-gray-300" size={18} />
                  <input name="phone" placeholder="+1 (234) 567" className="auth-input pl-10 w-full" onChange={handleChange} />
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 mb-2 block">Address</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3.5 text-gray-300" size={18} />
                <input name="address" placeholder="123 Eco Street..." className="auth-input pl-10 w-full" onChange={handleChange} />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 mb-4 block text-center md:text-left">Select Your Role</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {roles.map((role) => (
                  <label
                    key={role.value}
                    className={`relative p-4 flex flex-col items-center justify-center border-2 rounded-2xl cursor-pointer transition-all duration-300 ${formData.role === role.value
                        ? 'border-eco-600 bg-eco-50 ring-2 ring-eco-500 ring-opacity-10'
                        : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                      }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={role.value}
                      className="sr-only"
                      onChange={handleChange}
                      checked={formData.role === role.value}
                    />
                    <div className={`mb-2 ${formData.role === role.value ? 'text-eco-600' : 'text-gray-400'}`}>
                      {role.icon}
                    </div>
                    <span className={`text-sm font-bold ${formData.role === role.value ? 'text-eco-900' : 'text-gray-500'}`}>{role.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 eco-gradient text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Register Now"}
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
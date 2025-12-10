import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, Facebook, Instagram } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <section className="py-16 md:py-20 bg-linear-to-br from-gray-900 via-blue-900 to-black min-h-screen">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14 pt-14">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-3">
            Get In <span className="text-cyan-400 drop-shadow-lg">Touch</span>
          </h1>
          <p className="text-lg text-gray-300">Hum aapke sawalon ka intezar kar rahe hain!</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start max-w-5xl mx-auto">

          {/* FORM — Ab Pure White Background + Inputs */}
          <div className="relative group">
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-200
                            transform transition-all duration-500 hover:scale-[1.015] hover:shadow-2xl">

              {isSubmitted && (
                <div className="absolute inset-0 bg-green-600/95 rounded-3xl flex items-center justify-center z-10 animate-pulse">
                  <div className="text-center text-white">
                    <div className="text-5xl mb-3">Sent!</div>
                    <p className="text-xl font-bold">Message Sent Successfully!</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-7">
                <div className="relative">
                  <input
                    type="text" required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-5 py-4 bg-gray-100 border border-gray-300 rounded-xl text-gray-800 text-base
                               focus:outline-none focus:border-cyan-500 focus:bg-white transition-all duration-300 peer placeholder-gray-500"
                    placeholder=" "
                  />
                  <label className="absolute left-5 -top-2.5 bg-white px-2 text-cyan-600 text-sm font-medium
                                   transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-500
                                   peer-focus:-top-2.5 peer-focus:text-cyan-600">
                    Your Name
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="email" required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-5 py-4 bg-gray-100 border border-gray-300 rounded-xl text-gray-800 text-base
                               focus:outline-none focus:border-cyan-500 focus:bg-white transition-all duration-300 peer"
                    placeholder=" "
                  />
                  <label className="absolute left-5 -top-2.5 bg-white px-2 text-cyan-600 text-sm font-medium
                                   transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-500
                                   peer-focus:-top-2.5 peer-focus:text-cyan-600">
                    Email Address
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="tel" required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-5 py-4 bg-gray-100 border border-gray-300 rounded-xl text-gray-800 text-base
                               focus:outline-none focus:border-cyan-500 focus:bg-white transition-all duration-300 peer"
                    placeholder=" "
                  />
                  <label className="absolute left-5 -top-2.5 bg-white px-2 text-cyan-600 text-sm font-medium
                                   transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-500
                                   peer-focus:-top-2.5 peer-focus:text-cyan-600">
                    Phone Number
                  </label>
                </div>

                <div className="relative">
                  <textarea
                    rows="4" required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-5 py-4 bg-gray-100 border border-gray-300 rounded-xl text-gray-800 text-base resize-none
                               focus:outline-none focus:border-cyan-500 focus:bg-white transition-all duration-300 peer"
                    placeholder=" "
                  />
                  <label className="absolute left-5 -top-2.5 bg-white px-2 text-cyan-600 text-sm font-medium
                                   transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-500
                                   peer-focus:-top-2.5 peer-focus:text-cyan-600">
                    Your Message
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-linear-to-r from-cyan-500 to-blue-600 text-white font-bold py-4 rounded-full
                             shadow-xl hover:shadow-cyan-500/70 hover:scale-105 active:scale-95 transition-all duration-300
                             relative overflow-hidden group"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2 text-lg">
                    <Send className="w-5 h-5" /> Send Message
                  </span>
                  <div className="absolute inset-0 bg-white/30 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </button>
              </form>
            </div>
          </div>

          {/* Right Side Contact Info - Same Dark Theme */}
          <div className="space-y-8 text-white">
            <div className="space-y-6">
              <div className="flex items-center gap-5 group hover:translate-x-3 transition-all duration-300">
                <div className="bg-cyan-500/20 p-4 rounded-2xl group-hover:bg-cyan-500 group-hover:scale-110 transition-all">
                  <Phone className="w-8 h-8 text-cyan-400" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Call Us</p>
                  <a href="tel:+923006622815" className="text-xl font-bold hover:text-cyan-400 transition">+92 300 662815</a>
                </div>
              </div>

              <div className="flex items-center gap-5 group hover:translate-x-3 transition-all duration-300">
                <div className="bg-cyan-500/20 p-4 rounded-2xl group-hover:bg-cyan-500 group-hover:scale-110 transition-all">
                  <Mail className="w-8 h-8 text-cyan-400" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Email Us</p>
                <a href="mailto:info@techhubsystems.com" className="text-lg font-bold hover:text-cyan-400 transition break-all">
                  info@techhubsystems.com
                </a>
                </div>
              </div>

              <div className="flex items-start gap-5 group hover:translate-x-3 transition-all duration-300">
                <div className="bg-cyan-500/20 p-4 rounded-2xl group-hover:bg-cyan-500 group-hover:scale-110 transition-all">
                  <MapPin className="w-8 h-8 text-cyan-400" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Visit Us</p>
                  <p className="text-lg font-bold leading-relaxed">
                    357/A Choti, D Ground Block A<br />
                    People's Colony No 1, Faisalabad,<br />
                    Punjab 37000
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <p className="text-2xl font-bold mb-5 text-cyan-400">Follow Us</p>
              <div className="flex gap-5">
                <a href="#" className="bg-white/10 p-4 rounded-2xl hover:bg-blue-600 hover:scale-125 transition-all duration-300">
                  <Facebook className="w-7 h-7" />
                </a>
                <a href="https://wa.me/923006622815" target="_blank" rel="noopener noreferrer"
                   className="bg-white/10 p-4 rounded-2xl hover:bg-green-500 hover:scale-125 transition-all duration-300">
                  <FaWhatsapp className="w-7 h-7" />
                </a>
                <a href="#" className="bg-white/10 p-4 rounded-2xl hover:bg-pink-500 hover:scale-125 transition-all duration-300">
                  <Instagram className="w-7 h-7" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
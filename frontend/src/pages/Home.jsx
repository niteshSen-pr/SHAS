import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CalendarCheck, ShieldCheck, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative px-6 py-24 md:py-32 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Background elements */}
        <div className="absolute top-0 right-0 -z-10 translate-x-1/3 -translate-y-1/4">
          <div className="w-[600px] h-[600px] rounded-full bg-brand-100/50 blur-3xl" />
        </div>
        <div className="absolute bottom-0 left-0 -z-10 -translate-x-1/3 translate-y-1/4">
          <div className="w-[400px] h-[400px] rounded-full bg-blue-100/50 blur-3xl" />
        </div>

        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 text-brand-700 font-medium text-sm">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Healthcare</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold leading-tight text-slate-900">
            Smart Healthcare <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-blue-500">
              Future is Here
            </span>
          </h1>
          
          <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
            Experience next-generation medical care. Use our AI symptom checker to find the right specialist and book appointments instantly with top doctors.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/auth" className="btn-primary flex items-center justify-center gap-2">
              Get Started
            </Link>
            <Link to="/doctors" className="btn-secondary flex items-center justify-center">
              Browse Doctors
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 w-full max-w-lg"
        >
          <div className="glass-card p-8 rotate-3 hover:rotate-0 transition-transform duration-500">
            <div className="aspect-square bg-gradient-to-br from-brand-100 to-blue-50 rounded-2xl flex items-center justify-center p-8">
              <img src="https://cdni.iconscout.com/illustration/premium/thumb/online-doctor-appointment-4488967-3738515.png" alt="Doctors" className="w-full h-full object-contain mix-blend-multiply" />
            </div>
            <div className="mt-6 flex justify-between items-center px-4 py-3 bg-white rounded-xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Verified Doctors</p>
                  <p className="text-xs text-slate-500">100% Secure & Trusted</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-24 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Why choose us?</h2>
            <p className="mt-4 text-slate-600">Everything you need for better health management in one place.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">AI Symptom Check</h3>
              <p className="text-slate-600">Describe what you are feeling, and our intelligent AI will suggest possible conditions and the right specialist.</p>
            </div>
            
            <div className="p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-xl flex items-center justify-center mb-6">
                <CalendarCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Easy Booking</h3>
              <p className="text-slate-600">Find doctors according to your needs and book an appointment seamlessly from our platform.</p>
            </div>
            
            <div className="p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                <Stethoscope className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Expert Doctors</h3>
              <p className="text-slate-600">Connect with highly qualified professionals, manage your visits, and take control of your health.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../store/api';
import useAuthStore from '../store/authStore';
import Spinner from '../components/Spinner';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const [formData, setFormData] = setFormState({
    name: '',
    email: '',
    password: '',
    role: 'patient',
    specialization: '',
    experience: ''
  });

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-6 bg-slate-50/50">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-card w-full max-w-md p-8"
      >
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-900">
            {isLogin ? 'Welcome Back!' : 'Create an Account'}
          </h2>
          <p className="text-slate-500 mt-2">
            {isLogin ? 'Enter your details to login.' : 'Join our healthcare platform.'}
          </p>
        </div>

        <form onSubmit={async (e) => {
          e.preventDefault();
          setLoading(true);
          try {
            const endpoint = isLogin ? '/auth/login' : '/auth/register';
            const { data } = await api.post(endpoint, formData);
            login(data);
            toast.success('Successfully logged in!');
            if (data.role === 'doctor') {
              navigate('/doctor-dashboard');
            } else {
              navigate('/patient-dashboard');
            }
          } catch (error) {
            toast.error(error.response?.data?.message || 'Something went wrong');
          } finally {
            setLoading(false);
          }
        }} className="space-y-4">
          
          {!isLogin && (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input required type="text" className="input-field" placeholder="John Doe" 
                  value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">I am a</label>
                <select className="input-field" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
                  <option value="patient">Patient</option>
                  <option value="doctor">Doctor</option>
                </select>
              </div>

              {formData.role === 'doctor' && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Specialization</label>
                    <input required={!isLogin && formData.role === 'doctor'} type="text" className="input-field" placeholder="e.g., Cardiologist" 
                      value={formData.specialization} onChange={e => setFormData({...formData, specialization: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Years of Experience</label>
                    <input required={!isLogin && formData.role === 'doctor'} type="number" className="input-field" placeholder="e.g., 5" 
                      value={formData.experience} onChange={e => setFormData({...formData, experience: e.target.value})} />
                  </div>
                </motion.div>
              )}
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
            <input required type="email" className="input-field" placeholder="you@example.com" 
              value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input required type="password" className="input-field" placeholder="••••••••" 
              value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
          </div>

          <button type="submit" className="btn-primary w-full flex justify-center items-center h-12" disabled={loading}>
            {loading ? <Spinner /> : (isLogin ? 'Login' : 'Sign Up')}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-slate-600">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => setIsLogin(!isLogin)} className="text-brand-600 font-medium hover:underline">
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );

  function setFormState(initial) {
    return React.useState(initial);
  }
};

export default Auth;

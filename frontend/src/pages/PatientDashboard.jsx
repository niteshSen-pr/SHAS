import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User as UserIcon, Activity } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../store/api';
import useAuthStore from '../store/authStore';
import Spinner from '../components/Spinner';

const PatientDashboard = () => {
  const { user } = useAuthStore();
  const [appointments, setAppointments] = setApptState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const { data } = await api.get('/appointments');
      setAppointments(data);
    } catch (error) {
      toast.error('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">My Dashboard</h1>
          <p className="text-slate-500 mt-1">Welcome back, {user?.name}</p>
        </div>
      </div>

      <div className="glass-card p-6 min-h-[400px]">
        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Calendar className="w-6 h-6 text-brand-500" />
          My Appointments
        </h2>

        {loading ? (
          <Spinner />
        ) : appointments.length === 0 ? (
          <div className="text-center py-12 text-slate-500 border-2 border-dashed border-slate-200 rounded-2xl">
            <Activity className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p>You have no appointments yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {appointments.map((appt) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={appt._id} 
                className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center shrink-0">
                    <UserIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Dr. {appt.doctor?.name}</h3>
                    <p className="text-sm text-slate-500 flex items-center gap-4 mt-1">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {appt.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {appt.time}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-col md:items-end gap-2 text-sm">
                  <span className={`px-3 py-1 rounded-full font-medium ${
                    appt.status === 'accepted' ? 'bg-green-100 text-green-700' :
                    appt.status === 'rejected' ? 'bg-red-100 text-red-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                  </span>
                  {appt.reason && <p className="text-slate-500 text-xs text-right max-w-[200px] truncate" title={appt.reason}>Reason: {appt.reason}</p>}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  function setApptState(initial) { return React.useState(initial); }
};

export default PatientDashboard;

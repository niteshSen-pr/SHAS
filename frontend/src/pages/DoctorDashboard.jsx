import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User as UserIcon, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../store/api';
import useAuthStore from '../store/authStore';
import Spinner from '../components/Spinner';

const DoctorDashboard = () => {
  const { user } = useAuthStore();
  const [appointments, setAppointments] = useState([]);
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

  const handleStatusUpdate = async (id, status) => {
    try {
      await api.put(`/appointments/${id}/status`, { status });
      toast.success(`Appointment ${status}`);
      // Optimistic update
      setAppointments(appointments.map(app => app._id === id ? { ...app, status } : app));
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Doctor Dashboard</h1>
          <p className="text-slate-500 mt-1">Dr. {user?.name}'s Appointments Overview</p>
        </div>
      </div>

      <div className="glass-card p-6 min-h-[400px]">
        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Calendar className="w-6 h-6 text-brand-500" />
          Patient Appointments
        </h2>

        {loading ? (
          <Spinner />
        ) : appointments.length === 0 ? (
          <div className="text-center py-12 text-slate-500 border-2 border-dashed border-slate-200 rounded-2xl">
            <UserIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p>You have no appointments scheduled.</p>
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
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                    <UserIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{appt.patient?.name}</h3>
                    <p className="text-sm text-slate-500 flex items-center gap-4 mt-1">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {appt.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {appt.time}</span>
                    </p>
                    {appt.reason && (
                      <div className="mt-2 text-sm bg-slate-50 p-2 rounded-lg text-slate-600 border border-slate-100">
                        <span className="font-medium">Reason:</span> {appt.reason}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {appt.status === 'pending' ? (
                    <>
                      <button 
                        onClick={() => handleStatusUpdate(appt._id, 'accepted')}
                        className="p-2 text-green-600 bg-green-50 rounded-full hover:bg-green-100 transition-colors"
                        title="Accept"
                      >
                        <CheckCircle className="w-6 h-6" />
                      </button>
                      <button 
                        onClick={() => handleStatusUpdate(appt._id, 'rejected')}
                        className="p-2 text-red-600 bg-red-50 rounded-full hover:bg-red-100 transition-colors"
                        title="Reject"
                      >
                        <XCircle className="w-6 h-6" />
                      </button>
                    </>
                  ) : (
                    <span className={`px-4 py-2 rounded-xl font-semibold text-sm ${
                      appt.status === 'accepted' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'
                    }`}>
                      {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;

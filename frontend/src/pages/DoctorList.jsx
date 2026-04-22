import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, CheckCircle } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../store/api';
import Spinner from '../components/Spinner';

const DoctorList = () => {
  const [searchParams] = useSearchParams();
  const initSpecialization = searchParams.get('specialization') || '';
  
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [specialization, setSpecialization] = useState(initSpecialization);
  const [bookingDoc, setBookingDoc] = useState(null);
  
  const [date, setDate] = useState('');
  const [time, setTime] = useState('10:00 AM');
  const [reason, setReason] = useState('');

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/doctors?specialization=${specialization}&search=${searchQuery}`);
      setDoctors(data);
    } catch (error) {
      toast.error('Failed to load doctors');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch, also listen to query changes from AI checker
    fetchDoctors();
  }, []); // Run on mount

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDoctors();
  };

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    if (!date || !time) return toast.error("Please select date and time");
    
    try {
      await api.post('/appointments', {
        doctorId: bookingDoc._id,
        date,
        time,
        reason
      });
      toast.success('Appointment booked successfully!');
      setBookingDoc(null);
    } catch (err) {
      toast.error('Failed to book appointment');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      
      {/* Search Header */}
      <div className="glass-card p-6 mb-8 mt-4 bg-white">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">Find & Book Top Doctors</h1>
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search doctor name..." 
              className="input-field pl-10"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex-1">
            <select 
              className="input-field" 
              value={specialization}
              onChange={e => setSpecialization(e.target.value)}
            >
              <option value="">All Specializations</option>
              <option value="Cardiologist">Cardiologist</option>
              <option value="Dermatologist">Dermatologist</option>
              <option value="Neurologist">Neurologist</option>
              <option value="General Physician">General Physician</option>
            </select>
          </div>
          <button type="submit" className="btn-primary md:w-auto w-full">
            Search
          </button>
        </form>
      </div>

      {loading ? (
        <Spinner />
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.length === 0 ? (
            <div className="col-span-full py-12 text-center text-slate-500 bg-white rounded-2xl border border-slate-200">
              No doctors found matching your criteria.
            </div>
          ) : (
            doctors.map((doc, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                key={doc._id} 
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center shrink-0 border-2 border-white shadow-sm">
                      <span className="text-xl font-bold text-brand-600">{doc.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-slate-900 border-b border-transparent">Dr. {doc.name}</h3>
                      <p className="text-brand-600 font-medium text-sm">{doc.specialization}</p>
                      <p className="text-slate-500 text-xs mt-1">{doc.experience} Years Exp.</p>
                    </div>
                  </div>
                  
                  <div className="bg-slate-50 p-3 rounded-xl mb-6">
                    <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">Availability</p>
                    <div className="flex flex-col gap-1.5">
                      {doc.availability.map((av, idx) => (
                        <span key={idx} className="text-sm text-slate-700 flex items-center gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-green-500 shrink-0" /> {av}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={() => setBookingDoc(doc)}
                    className="w-full btn-secondary text-brand-600 border-brand-200 hover:bg-brand-50"
                  >
                    Book Appointment
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      )}

      {/* Booking Modal */}
      {bookingDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl overflow-hidden w-full max-w-lg shadow-2xl"
          >
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h2 className="text-xl font-bold text-slate-800">Book Appointment</h2>
              <button onClick={() => setBookingDoc(null)} className="text-slate-400 hover:text-slate-600 w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-200 transition-colors">
                ✕
              </button>
            </div>
            
            <form onSubmit={handleBookAppointment} className="p-6 space-y-4">
              <div className="flex items-center gap-3 p-4 bg-brand-50 rounded-xl mb-6 border border-brand-100">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                   <span className="font-bold text-brand-600">{bookingDoc.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Dr. {bookingDoc.name}</p>
                  <p className="text-sm text-brand-600">{bookingDoc.specialization}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                  <input required type="date" className="input-field" value={date} onChange={e => setDate(e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Time</label>
                  <select required className="input-field" value={time} onChange={e => setTime(e.target.value)}>
                    <option>09:00 AM</option>
                    <option>10:00 AM</option>
                    <option>11:00 AM</option>
                    <option>02:00 PM</option>
                    <option>03:00 PM</option>
                    <option>04:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Reason for visit</label>
                <textarea 
                  className="input-field resize-none h-24" 
                  placeholder="Briefly describe your symptoms or reason for visit..."
                  value={reason} onChange={e => setReason(e.target.value)}
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setBookingDoc(null)} className="flex-1 btn-secondary bg-slate-100 border-transparent hover:bg-slate-200">
                  Cancel
                </button>
                <button type="submit" className="flex-1 btn-primary">
                  Confirm Booking
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
};

export default DoctorList;

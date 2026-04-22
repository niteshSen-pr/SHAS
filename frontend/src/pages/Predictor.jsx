import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Sparkles, AlertTriangle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../store/api';
import toast from 'react-hot-toast';

const Predictor = () => {
  const [symptoms, setSymptoms] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!symptoms.trim()) return;

    setLoading(true);
    setResult(null);
    try {
      const { data } = await api.post('/ai/analyze-symptoms', { symptoms });
      setResult(data);
    } catch (error) {
      toast.error('Failed to analyze symptoms. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center justify-center gap-3">
          <Bot className="w-8 h-8 text-brand-500" />
          AI Symptom Analyzer
        </h1>
        <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
          Describe what you're experiencing, and our AI will provide insights into possible conditions and recommend the appropriate specialist.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Input Section */}
        <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="glass-card p-6 h-fit bg-white border border-slate-200">
          <form onSubmit={handleAnalyze}>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              How are you feeling today?
            </label>
            <textarea
              className="input-field min-h-[150px] resize-none mb-4"
              placeholder="E.g., I have been having a severe headache for the past two days, accompanied by slight dizziness..."
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
            />
            
            <button 
              type="submit" 
              disabled={loading || !symptoms.trim()} 
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Analyzing...
                </span>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Analyze Symptoms
                </>
              )}
            </button>
          </form>

          <div className="mt-4 flex items-start gap-3 p-4 bg-amber-50 rounded-lg text-amber-800 text-xs leading-relaxed border border-amber-100">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <p>
              <strong>Disclaimer:</strong> This tool uses AI to suggest potential conditions and is NOT a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician.
            </p>
          </div>
        </motion.div>

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {result ? (
            <motion.div 
              key="results"
              initial={{ x: 20, opacity: 0 }} 
              animate={{ x: 0, opacity: 1 }} 
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card p-6 bg-gradient-to-br from-brand-50 to-white border border-brand-100 space-y-6"
            >
              <h2 className="text-xl font-bold text-slate-800 border-b border-brand-100 pb-3">Analysis Results</h2>
              
              <div>
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">AI Assessment</h3>
                <p className="text-slate-700 leading-relaxed text-sm bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                  {result.analysis}
                </p>
              </div>

              {result.possibleDiseases && (
                <div>
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Possible Conditions</h3>
                  <div className="flex flex-wrap gap-2">
                    {result.possibleDiseases.map((disease, i) => (
                      <span key={i} className="px-3 py-1 bg-red-50 text-red-700 border border-red-100 rounded-full text-sm font-medium">
                        {disease}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Recommended Specialist</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {result.recommendedSpecializations.map((spec, i) => (
                    <span key={i} className="px-3 py-1 bg-brand-100 text-brand-700 border border-brand-200 rounded-full text-sm font-medium">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => navigate(`/doctors?specialization=${result.recommendedSpecializations[0]}`)}
                className="w-full btn-secondary text-brand-600 border-brand-200 bg-white flex items-center justify-center gap-2 mt-4 hover:bg-brand-50"
              >
                Find Specialists <ArrowRight className="w-4 h-4" />
              </button>

            </motion.div>
          ) : (
            <motion.div 
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center h-full border-2 border-dashed border-slate-200 rounded-2xl min-h-[300px]"
            >
              <div className="text-center text-slate-400 p-6">
                <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>Input your symptoms to see AI insights here</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Predictor;

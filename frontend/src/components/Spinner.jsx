import React from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

const Spinner = ({ fullScreen = false }) => {
  const content = (
    <div className="flex flex-col items-center justify-center p-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      >
        <Activity className="w-10 h-10 text-brand-500" />
      </motion.div>
      <p className="mt-2 text-sm text-slate-500 font-medium">Loading...</p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
        {content}
      </div>
    );
  }

  return content;
};

export default Spinner;

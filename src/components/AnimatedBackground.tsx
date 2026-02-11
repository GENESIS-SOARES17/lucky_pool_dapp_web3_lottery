import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useStore } from '../store/useStore';

const BackgroundSelector: React.FC = () => {
  const { background, setBackground } = useStore();

  const toggleBackground = () => {
    setBackground(background === 'neura' ? 'light' : 'neura');
  };

  return (
    <motion.button
      onClick={toggleBackground}
      className="fixed bottom-6 right-6 z-50 p-4 rounded-full glass-card hover:bg-surface-light/50 transition-colors shadow-lg"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
    >
      {background === 'neura' ? (
        <Sun className="w-6 h-6 text-yellow-400" />
      ) : (
        <Moon className="w-6 h-6 text-indigo-400" />
      )}
    </motion.button>
  );
};

export default BackgroundSelector;
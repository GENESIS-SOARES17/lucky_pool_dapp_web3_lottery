import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shuffle, Ticket, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { Pool, useStore } from '../store/useStore';
import toast from 'react-hot-toast';

interface TicketPurchaseModalProps {
  pool: Pool;
  onClose: () => void;
}

const TicketPurchaseModal: React.FC<TicketPurchaseModalProps> = ({ pool, onClose }) => {
  const { isConnected, balance, purchaseTicket, isLoading, connectWallet, nativeSymbol } = useStore();
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([]);
  const [step, setStep] = useState<'select' | 'confirm' | 'success'>('select');

  const maxNumbers = 5;
  const numberRange = Array.from({ length: 49 }, (_, i) => i + 1);

  const toggleNumber = (num: number) => {
    if (selectedNumbers.includes(num)) {
      setSelectedNumbers(selectedNumbers.filter(n => n !== num));
    } else if (selectedNumbers.length < maxNumbers) {
      setSelectedNumbers([...selectedNumbers, num].sort((a, b) => a - b));
    }
  };

  const randomize = () => {
    const numbers: number[] = [];
    while (numbers.length < maxNumbers) {
      const num = Math.floor(Math.random() * 49) + 1;
      if (!numbers.includes(num)) {
        numbers.push(num);
      }
    }
    setSelectedNumbers(numbers.sort((a, b) => a - b));
  };

  const handlePurchase = async () => {
    if (!isConnected) {
      await connectWallet();
      return;
    }

    if (balance < pool.ticketPrice) {
      toast.error('Insufficient balance');
      return;
    }

    setStep('confirm');
    
    try {
      await purchaseTicket(pool.id, selectedNumbers);
      setStep('success');
      toast.success('Ticket purchased successfully!', {
        icon: '🎉',
        style: {
          background: '#1E293B',
          color: '#fff',
          border: '1px solid rgba(16, 185, 129, 0.3)',
        },
      });
    } catch (error) {
      setStep('select');
      toast.error('Transaction failed');
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        {/* Modal */}
        <motion.div
          className="relative w-full max-w-2xl glass rounded-2xl overflow-hidden"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div>
              <h3 className="text-2xl font-bold text-white">{pool.name}</h3>
              <p className="text-gray-400">Select {maxNumbers} lucky numbers</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {step === 'select' && (
              <>
                {/* Selected Numbers Display */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-2">
                    {Array.from({ length: maxNumbers }).map((_, i) => (
                      <motion.div
                        key={i}
                        className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${
                          selectedNumbers[i]
                            ? 'bg-gradient-to-br from-primary to-secondary text-white'
                            : 'bg-surface border-2 border-dashed border-gray-600 text-gray-600'
                        }`}
                        animate={selectedNumbers[i] ? { scale: [1, 1.1, 1] } : {}}
                      >
                        {selectedNumbers[i] || '?'}
                      </motion.div>
                    ))}
                  </div>
                  <motion.button
                    onClick={randomize}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card hover:bg-surface-light/50 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Shuffle className="w-4 h-4 text-primary" />
                    <span className="text-sm text-gray-300">Random</span>
                  </motion.button>
                </div>

                {/* Number Grid */}
                <div className="grid grid-cols-7 gap-2 mb-6">
                  {numberRange.map((num) => (
                    <motion.button
                      key={num}
                      onClick={() => toggleNumber(num)}
                      disabled={selectedNumbers.length >= maxNumbers && !selectedNumbers.includes(num)}
                      className={`aspect-square rounded-lg font-semibold text-sm transition-all duration-200 ${
                        selectedNumbers.includes(num)
                          ? 'bg-gradient-to-br from-primary to-secondary text-white shadow-lg shadow-primary/30'
                          : 'bg-surface hover:bg-surface-light text-gray-300 disabled:opacity-30 disabled:cursor-not-allowed'
                      }`}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {num}
                    </motion.button>
                  ))}
                </div>

                {/* Price Info */}
                <div className="glass-card rounded-xl p-4 mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">Ticket Price</span>
                    <span className="text-white font-semibold">{pool.ticketPrice} {nativeSymbol}</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">Gas Fee (est.)</span>
                    <span className="text-white font-semibold">~0.002 {nativeSymbol}</span>
                  </div>
                  <div className="border-t border-white/10 pt-2 mt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300 font-medium">Total</span>
                      <span className="text-xl font-bold gradient-text">
                        {(pool.ticketPrice + 0.002).toFixed(3)} {nativeSymbol}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Warning if not connected */}
                {!isConnected && (
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-warning/10 border border-warning/30 mb-6">
                    <AlertCircle className="w-5 h-5 text-warning flex-shrink-0" />
                    <p className="text-sm text-warning">Connect your wallet to purchase tickets</p>
                  </div>
                )}

                {/* Purchase Button */}
                <motion.button
                  onClick={handlePurchase}
                  disabled={selectedNumbers.length < maxNumbers}
                  className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                    selectedNumbers.length === maxNumbers
                      ? 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/30'
                      : 'bg-surface text-gray-500 cursor-not-allowed'
                  }`}
                  whileHover={selectedNumbers.length === maxNumbers ? { scale: 1.02 } : {}}
                  whileTap={selectedNumbers.length === maxNumbers ? { scale: 0.98 } : {}}
                >
                  <Ticket className="w-5 h-5" />
                  {isConnected ? 'Purchase Ticket' : 'Connect Wallet'}
                </motion.button>
              </>
            )}

            {step === 'confirm' && (
              <div className="text-center py-12">
                <motion.div
                  className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                >
                  <Loader2 className="w-10 h-10 text-white" />
                </motion.div>
                <h4 className="text-xl font-bold text-white mb-2">Processing Transaction</h4>
                <p className="text-gray-400 mb-4">Please confirm in your wallet...</p>
                <div className="flex justify-center gap-2">
                  {selectedNumbers.map((num, i) => (
                    <motion.div
                      key={i}
                      className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 flex items-center justify-center"
                      animate={{ y: [0, -5, 0] }}
                      transition={{ delay: i * 0.1, duration: 1, repeat: Infinity }}
                    >
                      <span className="font-bold text-white">{num}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {step === 'success' && (
              <div className="text-center py-12">
                <motion.div
                  className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-success to-emerald-400 flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 10, stiffness: 200 }}
                >
                  <CheckCircle className="w-10 h-10 text-white" />
                </motion.div>
                <h4 className="text-xl font-bold text-white mb-2">Ticket Purchased!</h4>
                <p className="text-gray-400 mb-6">Good luck in the draw!</p>
                <div className="flex justify-center gap-2 mb-6">
                  {selectedNumbers.map((num, i) => (
                    <motion.div
                      key={i}
                      className="w-12 h-12 rounded-xl bg-gradient-to-br from-success/20 to-success/5 border border-success/30 flex items-center justify-center"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <span className="font-bold text-success">{num}</span>
                    </motion.div>
                  ))}
                </div>
                <motion.button
                  onClick={onClose}
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Done
                </motion.button>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TicketPurchaseModal;
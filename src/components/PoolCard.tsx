import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, Trophy, Zap, CheckCircle, Loader2 } from 'lucide-react';
import { Pool } from '../store/useStore';

interface PoolCardProps {
  pool: Pool;
  onSelect: (pool: Pool) => void;
  index: number;
}

const PoolCard: React.FC<PoolCardProps> = ({ pool, onSelect, index }) => {
  const getTimeRemaining = (endTime: Date) => {
    const now = new Date();
    const diff = endTime.getTime() - now.getTime();
    
    if (diff <= 0) return 'Ended';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const getStatusColor = (status: Pool['status']) => {
    switch (status) {
      case 'active': return 'text-success';
      case 'drawing': return 'text-warning';
      case 'completed': return 'text-gray-400';
    }
  };

  const getStatusIcon = (status: Pool['status']) => {
    switch (status) {
      case 'active': return <Zap className="w-4 h-4" />;
      case 'drawing': return <Loader2 className="w-4 h-4 animate-spin" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
    }
  };

  const progressPercentage = (pool.participants / pool.maxParticipants) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative glass-card rounded-2xl p-6 h-full overflow-hidden">
        {/* Status Badge */}
        <div className={`absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full glass ${getStatusColor(pool.status)}`}>
          {getStatusIcon(pool.status)}
          <span className="text-xs font-medium capitalize">{pool.status}</span>
        </div>

        {/* Pool Name */}
        <h3 className="text-xl font-bold text-white mb-4 pr-24">{pool.name}</h3>

        {/* Prize Pool */}
        <div className="mb-6">
          <p className="text-sm text-gray-400 mb-1">Prize Pool</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold gradient-text">{pool.prizePool.toFixed(2)}</span>
            <span className="text-lg text-gray-400">tNEURA</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="glass rounded-xl p-3">
            <div className="flex items-center gap-2 text-gray-400 mb-1">
              <Trophy className="w-4 h-4" />
              <span className="text-xs">Ticket Price</span>
            </div>
            <p className="text-lg font-semibold text-white">{pool.ticketPrice} tNEURA</p>
          </div>
          
          <div className="glass rounded-xl p-3">
            <div className="flex items-center gap-2 text-gray-400 mb-1">
              <Clock className="w-4 h-4" />
              <span className="text-xs">Time Left</span>
            </div>
            <p className="text-lg font-semibold text-white">{getTimeRemaining(pool.endTime)}</p>
          </div>
        </div>

        {/* Participants Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-gray-400">
              <Users className="w-4 h-4" />
              <span className="text-sm">Participants</span>
            </div>
            <span className="text-sm text-white font-medium">
              {pool.participants}/{pool.maxParticipants}
            </span>
          </div>
          <div className="h-2 bg-surface rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
            />
          </div>
        </div>

        {/* Winning Numbers (for completed pools) */}
        {pool.status === 'completed' && pool.winningNumbers && (
          <div className="mb-6">
            <p className="text-sm text-gray-400 mb-2">Winning Numbers</p>
            <div className="flex gap-2">
              {pool.winningNumbers.map((num, i) => (
                <motion.div
                  key={i}
                  className="w-10 h-10 rounded-lg bg-gradient-to-br from-success/20 to-success/5 border border-success/30 flex items-center justify-center"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: i * 0.1 + 0.5 }}
                >
                  <span className="text-success font-bold">{num}</span>
                </motion.div>
              ))}
            </div>
            {pool.winner && (
              <p className="text-sm text-gray-400 mt-2">
                Winner: <span className="text-success font-mono">{pool.winner}</span>
              </p>
            )}
          </div>
        )}

        {/* Action Button */}
        <motion.button
          onClick={() => onSelect(pool)}
          disabled={pool.status !== 'active'}
          className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
            pool.status === 'active'
              ? 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/25'
              : 'bg-surface text-gray-500 cursor-not-allowed'
          }`}
          whileHover={pool.status === 'active' ? { scale: 1.02 } : {}}
          whileTap={pool.status === 'active' ? { scale: 0.98 } : {}}
        >
          {pool.status === 'active' ? 'Enter Pool' : pool.status === 'drawing' ? 'Drawing...' : 'View Results'}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default PoolCard;
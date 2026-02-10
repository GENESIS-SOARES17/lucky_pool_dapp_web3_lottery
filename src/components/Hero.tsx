import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Users, Shield } from 'lucide-react';
import { useStore } from '../store/useStore';

const Hero: React.FC = () => {
  const { pools } = useStore();
  
  const totalPrizePool = pools.reduce((acc, pool) => acc + pool.prizePool, 0);
  const totalParticipants = pools.reduce((acc, pool) => acc + pool.participants, 0);

  const stats = [
    { label: 'Total Prize Pool', value: `${totalPrizePool.toFixed(2)} ETH`, icon: TrendingUp },
    { label: 'Active Players', value: totalParticipants.toLocaleString(), icon: Users },
    { label: 'Pools Available', value: pools.filter(p => p.status === 'active').length.toString(), icon: Sparkles },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-4">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Shield className="w-4 h-4 text-success" />
              <span className="text-sm text-gray-300">Provably Fair • On-Chain Randomness</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-white">Win Big with</span>
              <br />
              <span className="gradient-text">Decentralized</span>
              <br />
              <span className="text-white">Lottery</span>
            </h1>

            <p className="text-xl text-gray-400 mb-8 max-w-lg">
              Join the most transparent and fair lottery on the blockchain. 
              Pick your lucky numbers, buy tickets, and compete for massive prize pools.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <motion.a
                href="#pools"
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-lg shadow-lg hover:shadow-primary/30 transition-all duration-300"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Enter Pool Now
              </motion.a>
              <motion.a
                href="#how-it-works"
                className="px-8 py-4 rounded-xl glass-card text-white font-semibold text-lg hover:bg-surface-light/50 transition-all duration-300"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                How It Works
              </motion.a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="glass-card rounded-xl p-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <stat.icon className="w-5 h-5 text-primary mb-2" />
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-gray-400">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - 3D Lottery Ball Animation */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              {/* Main Lottery Ball */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-secondary to-accent shadow-2xl"
                animate={{ 
                  rotateY: [0, 360],
                  rotateX: [0, 15, 0, -15, 0],
                }}
                transition={{ 
                  rotateY: { duration: 20, repeat: Infinity, ease: 'linear' },
                  rotateX: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="absolute inset-4 rounded-full bg-gradient-to-br from-white/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-8xl font-bold text-white/90 drop-shadow-lg">7</span>
                </div>
              </motion.div>

              {/* Floating Mini Balls */}
              {[14, 21, 35, 42].map((num, index) => (
                <motion.div
                  key={num}
                  className="absolute w-16 h-16 rounded-full bg-gradient-to-br from-surface-light to-surface flex items-center justify-center shadow-xl border border-primary/30"
                  style={{
                    top: `${20 + index * 20}%`,
                    left: index % 2 === 0 ? '-10%' : '90%',
                  }}
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 360],
                  }}
                  transition={{
                    y: { duration: 3 + index * 0.5, repeat: Infinity, ease: 'easeInOut' },
                    rotate: { duration: 10 + index * 2, repeat: Infinity, ease: 'linear' },
                  }}
                >
                  <span className="text-xl font-bold text-white">{num}</span>
                </motion.div>
              ))}

              {/* Glow Effect */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(158, 127, 255, 0.4) 0%, transparent 70%)',
                  filter: 'blur(40px)',
                }}
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

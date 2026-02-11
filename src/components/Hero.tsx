import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Users } from 'lucide-react';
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
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full glass-card mb-4 md:mb-6 overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full blur-sm"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <motion.img
                  src="/logo.png"
                  alt="Verified"
                  className="w-3 h-3 md:w-4 md:h-4 relative z-10 object-contain"
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity,
                    repeatDelay: 1
                  }}
                />
              </div>
              
              <motion.span
                className="text-xs md:text-sm text-gray-300 font-medium relative"
                initial={{ opacity: 0.8 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
              >
                Provably Fair • On-Chain Randomness
              </motion.span>
              
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute inset-0 animate-ping bg-green-400 rounded-full"></div>
              </div>
            </motion.div>

            <motion.h1 
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="text-white">Win Big with</span>
              <br />
              <motion.span 
                className="gradient-text inline-block"
                animate={{ 
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] 
                }}
                transition={{ 
                  duration: 8, 
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ backgroundSize: '300% 300%' }}
              >
                Decentralized
              </motion.span>
              <br />
              <span className="text-white">Lottery</span>
            </motion.h1>

            <motion.p 
              className="text-xl text-gray-400 mb-8 max-w-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Join the most transparent and fair lottery on the blockchain. 
              Pick your lucky numbers, buy tickets, and compete for massive prize pools.
            </motion.p>

            <div className="flex flex-wrap gap-4 mb-12">
              <motion.a
                href="#pools"
                className="relative overflow-hidden group"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
                <div className="px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-lg shadow-lg hover:shadow-primary/30 transition-all duration-300 relative z-10">
                  Enter Pool Now
                </div>
              </motion.a>
              
              <motion.a
                href="#how-it-works"
                className="relative overflow-hidden group"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="px-8 py-4 rounded-xl glass-card text-white font-semibold text-lg hover:bg-surface-light/50 transition-all duration-300 relative z-10 border border-white/10">
                  How It Works
                </div>
              </motion.a>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="glass-card rounded-xl p-4 relative overflow-hidden group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-secondary/0 to-accent/0 group-hover:from-primary/10 group-hover:via-secondary/10 group-hover:to-accent/10 transition-all duration-500" />
                  
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <stat.icon className="w-5 h-5 text-primary mb-2 relative z-10" />
                  </motion.div>
                  <motion.p 
                    className="text-2xl font-bold text-white relative z-10"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ delay: 1 + index * 0.2, duration: 2, repeat: Infinity }}
                  >
                    {stat.value}
                  </motion.p>
                  <p className="text-xs text-gray-400 relative z-10">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative w-80 h-80 md:w-96 md:h-96">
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
                  <motion.span 
                    className="text-8xl font-bold text-white/90 drop-shadow-lg"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    7
                  </motion.span>
                </div>
              </motion.div>

              {[14, 21, 35, 42].map((num, index) => (
                <motion.div
                  key={num}
                  className="absolute w-16 h-16 rounded-full bg-gradient-to-br from-surface-light to-surface flex items-center justify-center shadow-xl border border-primary/30 z-10"
                  style={{
                    top: `${20 + index * 20}%`,
                    left: index % 2 === 0 ? '-10%' : '90%',
                  }}
                  animate={{
                    y: [0, -30, 0],
                    rotate: [0, 360],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    y: { 
                      duration: 3 + index * 0.5, 
                      repeat: Infinity, 
                      ease: 'easeInOut',
                      delay: index * 0.2
                    },
                    rotate: { 
                      duration: 10 + index * 2, 
                      repeat: Infinity, 
                      ease: 'linear' 
                    },
                    scale: { 
                      duration: 2, 
                      repeat: Infinity,
                      delay: index * 0.3
                    },
                  }}
                  whileHover={{ scale: 1.3, zIndex: 20 }}
                >
                  <span className="text-xl font-bold text-white">{num}</span>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-sm" />
                </motion.div>
              ))}

              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={`particle-${i}`}
                  className="absolute w-2 h-2 bg-primary/40 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -40, 0],
                    x: [0, Math.random() * 20 - 10, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
              ))}

              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(158, 127, 255, 0.4) 0%, transparent 70%)',
                  filter: 'blur(40px)',
                }}
                animate={{ 
                  scale: [1, 1.3, 1], 
                  opacity: [0.3, 0.6, 0.3] 
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: 'easeInOut' 
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
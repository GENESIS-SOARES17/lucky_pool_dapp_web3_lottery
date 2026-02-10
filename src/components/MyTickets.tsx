import React from 'react';
import { motion } from 'framer-motion';
import { Ticket, Calendar, ExternalLink, Wallet } from 'lucide-react';
import { useStore } from '../store/useStore';

const MyTickets: React.FC = () => {
  const { isConnected, tickets, pools, connectWallet } = useStore();

  const getPoolName = (poolId: string) => {
    const pool = pools.find(p => p.id === poolId);
    return pool?.name || 'Unknown Pool';
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const formatTxHash = (hash: string) => {
    return `${hash.slice(0, 10)}...${hash.slice(-8)}`;
  };

  if (!isConnected) {
    return (
      <section id="my-tickets" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center py-20 glass-card rounded-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Wallet className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">Connect Your Wallet</h3>
            <p className="text-gray-400 mb-6">View your tickets by connecting your wallet</p>
            <motion.button
              onClick={connectWallet}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Connect Wallet
            </motion.button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="my-tickets" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-white mb-2">My Tickets</h2>
          <p className="text-gray-400">Your active lottery entries</p>
        </motion.div>

        {tickets.length === 0 ? (
          <motion.div
            className="text-center py-20 glass-card rounded-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Ticket className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No Tickets Yet</h3>
            <p className="text-gray-400">Enter a pool to get started!</p>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tickets.map((ticket, index) => (
              <motion.div
                key={ticket.id}
                className="glass-card rounded-2xl p-6 relative overflow-hidden group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full" />
                
                {/* Pool Name */}
                <div className="flex items-center gap-2 mb-4">
                  <Ticket className="w-5 h-5 text-primary" />
                  <span className="font-semibold text-white">{getPoolName(ticket.poolId)}</span>
                </div>

                {/* Numbers */}
                <div className="flex gap-2 mb-6">
                  {ticket.numbers.map((num, i) => (
                    <motion.div
                      key={i}
                      className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 flex items-center justify-center"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.05 + index * 0.1 }}
                    >
                      <span className="font-bold text-white">{num}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Details */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(ticket.purchaseDate)}</span>
                  </div>
                  <a
                    href={`https://etherscan.io/tx/${ticket.txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-primary text-sm hover:text-secondary transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span className="font-mono">{formatTxHash(ticket.txHash)}</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default MyTickets;

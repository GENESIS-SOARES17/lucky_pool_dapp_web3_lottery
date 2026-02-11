import React from 'react';
import { motion } from 'framer-motion';
import { Ticket, Calendar, ExternalLink, Wallet, AlertCircle } from 'lucide-react';
import { useStore } from '../store/useStore';

const MyTickets: React.FC = () => {
  const { isConnected, tickets, pools, connectWallet, chainId, nativeSymbol } = useStore();

  const NEURA_CHAIN_ID = 267;
  const isWrongNetwork = isConnected && chainId !== NEURA_CHAIN_ID;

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

  const getExplorerUrl = (txHash: string) => {
    return `https://testnet.explorer.neuraprotocol.io/tx/${txHash}`;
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
            <p className="text-gray-400 mb-6">View your tickets by connecting your wallet to Neura Testnet</p>
            <motion.button
              onClick={connectWallet}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Connect Wallet
            </motion.button>
            <div className="mt-6 text-sm text-gray-500">
              <p>Network: Neura Testnet (Chain ID: 267)</p>
              <p>RPC: https://rpc.ankr.com/neura_testnet</p>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  if (isWrongNetwork) {
    return (
      <section id="my-tickets" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center py-20 glass-card rounded-2xl border border-warning/30 bg-warning/5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <AlertCircle className="w-16 h-16 text-warning mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">Wrong Network</h3>
            <p className="text-gray-400 mb-4">Please switch to Neura Testnet to view your tickets</p>
            <div className="mb-6 p-4 rounded-lg bg-surface/50 inline-block">
              <div className="flex items-center gap-2">
                <span className="text-warning">Neura Testnet Required</span>
              </div>
              <p className="text-sm text-gray-400 mt-2">Chain ID: 267</p>
            </div>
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
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">My Tickets</h2>
              <p className="text-gray-400">Your active lottery entries on Neura Testnet</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full glass-card bg-success/10 border border-success/20">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-sm text-success font-medium">Connected to Neura</span>
            </div>
          </div>
          
          <div className="glass-card rounded-xl p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 flex items-center justify-center">
                  <Ticket className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Neura Testnet</h4>
                  <p className="text-sm text-gray-400">All your tickets are stored on-chain</p>
                </div>
              </div>
              <a
                href="https://testnet.explorer.neuraprotocol.io"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary font-medium text-sm transition-colors flex items-center gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                View Explorer
              </a>
            </div>
          </div>
        </motion.div>

        {tickets.length === 0 ? (
          <motion.div
            className="text-center py-20 glass-card rounded-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Ticket className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No Tickets Yet</h3>
            <p className="text-gray-400 mb-4">Enter a pool on Neura Testnet to get started!</p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <span className="text-sm text-primary">🎫 Tickets use {nativeSymbol} on Neura</span>
            </div>
          </motion.div>
        ) : (
          <>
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
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full" />
                  
                  <div className="flex items-center gap-2 mb-4">
                    <Ticket className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-white">{getPoolName(ticket.poolId)}</span>
                  </div>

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

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(ticket.purchaseDate)}</span>
                    </div>
                    <a
                      href={getExplorerUrl(ticket.txHash)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-primary text-sm hover:text-secondary transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="font-mono">{formatTxHash(ticket.txHash)}</span>
                    </a>
                  </div>

                  <div className="absolute bottom-4 right-4">
                    <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-primary/10 border border-primary/20">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                      <span className="text-xs text-primary">Neura</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-12 glass-card rounded-xl p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <h4 className="text-lg font-bold text-white mb-4">Neura Network Stats</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-lg bg-surface/50">
                  <p className="text-sm text-gray-400">Network</p>
                  <p className="text-white font-semibold">Neura Testnet</p>
                </div>
                <div className="p-4 rounded-lg bg-surface/50">
                  <p className="text-sm text-gray-400">Chain ID</p>
                  <p className="text-white font-semibold">267</p>
                </div>
                <div className="p-4 rounded-lg bg-surface/50">
                  <p className="text-sm text-gray-400">Currency</p>
                  <p className="text-white font-semibold">{nativeSymbol}</p>
                </div>
                <div className="p-4 rounded-lg bg-surface/50">
                  <p className="text-sm text-gray-400">Tickets</p>
                  <p className="text-white font-semibold">{tickets.length}</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
};

export default MyTickets;
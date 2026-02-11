import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, ExternalLink, Crown } from 'lucide-react';

const Winners: React.FC = () => {
  const recentWinners = [
    {
      address: '0x742d35Cc6634C0532925a3b844Bc9e7595f3f8a',
      prize: 125.5,
      pool: 'Mega Jackpot',
      date: '2 hours ago',
      txHash: '0x1234...5678',
    },
    {
      address: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
      prize: 45.2,
      pool: 'Weekly Fortune',
      date: '1 day ago',
      txHash: '0x2345...6789',
    },
    {
      address: '0xdD2FD4581271e230360230F9337D5c0430Bf44C0',
      prize: 15.8,
      pool: 'Daily Draw',
      date: '2 days ago',
      txHash: '0x3456...7890',
    },
    {
      address: '0x2546BcD3c84621e976D8185a91A922aE77ECEc30',
      prize: 250.0,
      pool: 'Premium Elite',
      date: '3 days ago',
      txHash: '0x4567...8901',
    },
    {
      address: '0xbDA5747bFD65F08deb54cb465eB87D40e51B197E',
      prize: 8.5,
      pool: 'Flash Pool',
      date: '4 days ago',
      txHash: '0x5678...9012',
    },
  ];

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <section id="winners" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-4">
            <Crown className="w-5 h-5 text-warning" />
            <span className="text-warning font-medium">Hall of Fame</span>
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">Recent Winners</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Congratulations to our lucky winners! You could be next.
          </p>
        </motion.div>

        {/* Winners List */}
        <div className="glass rounded-2xl overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-12 gap-4 p-4 bg-surface/50 border-b border-white/10 text-sm font-medium text-gray-400">
            <div className="col-span-1">#</div>
            <div className="col-span-3">Winner</div>
            <div className="col-span-3">Pool</div>
            <div className="col-span-2">Prize</div>
            <div className="col-span-2">Time</div>
            <div className="col-span-1">Tx</div>
          </div>

          {/* Rows */}
          {recentWinners.map((winner, index) => (
            <motion.div
              key={index}
              className="grid grid-cols-12 gap-4 p-4 border-b border-white/5 hover:bg-white/5 transition-colors items-center"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="col-span-1">
                {index === 0 ? (
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                    <Trophy className="w-4 h-4 text-white" />
                  </div>
                ) : (
                  <span className="text-gray-500 font-medium">{index + 1}</span>
                )}
              </div>
              
              <div className="col-span-3">
                <span className="font-mono text-white">{formatAddress(winner.address)}</span>
              </div>
              
              <div className="col-span-3">
                <span className="text-gray-300">{winner.pool}</span>
              </div>
              
              <div className="col-span-2">
                <span className="font-bold gradient-text">{winner.prize} ETH</span>
              </div>
              
              <div className="col-span-2">
                <span className="text-gray-400 text-sm">{winner.date}</span>
              </div>
              
              <div className="col-span-1">
                <a
                  href={`https://etherscan.io/tx/${winner.txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors inline-flex"
                >
                  <ExternalLink className="w-4 h-4 text-primary" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 mt-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {[
            { label: 'Total Paid Out', value: '12,450 ETH' },
            { label: 'Total Winners', value: '8,234' },
            { label: 'Biggest Win', value: '1,250 ETH' },
          ].map((stat, index) => (
            <div key={stat.label} className="glass-card rounded-xl p-6 text-center">
              <p className="text-3xl font-bold gradient-text mb-1">{stat.value}</p>
              <p className="text-gray-400">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Winners;

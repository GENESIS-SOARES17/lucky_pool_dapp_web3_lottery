import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, RefreshCw } from 'lucide-react';
import { useStore } from '../store/useStore';
import PoolCard from './PoolCard';
import TicketPurchaseModal from './TicketPurchaseModal';

const PoolsSection: React.FC = () => {
  const { pools, selectPool, selectedPool, refreshPools } = useStore();
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredPools = pools.filter(pool => {
    if (filter === 'all') return true;
    if (filter === 'active') return pool.status === 'active' || pool.status === 'drawing';
    return pool.status === 'completed';
  });

  const handleRefresh = () => {
    setIsRefreshing(true);
    refreshPools();
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <section id="pools" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-center justify-between mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <h2 className="text-4xl font-bold text-white mb-2">Active Pools</h2>
            <p className="text-gray-400">Choose your pool and try your luck</p>
          </div>

          <div className="flex items-center gap-4 mt-4 md:mt-0">
            {/* Filter Buttons */}
            <div className="flex items-center gap-2 glass-card rounded-xl p-1">
              {(['all', 'active', 'completed'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 capitalize ${
                    filter === f
                      ? 'bg-gradient-to-r from-primary to-secondary text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Refresh Button */}
            <motion.button
              onClick={handleRefresh}
              className="p-3 rounded-xl glass-card hover:bg-surface-light/50 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <RefreshCw className={`w-5 h-5 text-gray-400 ${isRefreshing ? 'animate-spin' : ''}`} />
            </motion.button>
          </div>
        </motion.div>

        {/* Pools Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPools.map((pool, index) => (
            <PoolCard
              key={pool.id}
              pool={pool}
              onSelect={selectPool}
              index={index}
            />
          ))}
        </div>

        {filteredPools.length === 0 && (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Filter className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-xl text-gray-400">No pools found</p>
            <p className="text-gray-500">Try changing the filter</p>
          </motion.div>
        )}
      </div>

      {/* Ticket Purchase Modal */}
      {selectedPool && (
        <TicketPurchaseModal
          pool={selectedPool}
          onClose={() => selectPool(null as any)}
        />
      )}
    </section>
  );
};

export default PoolsSection;

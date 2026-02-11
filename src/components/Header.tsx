import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wallet, 
  ChevronDown, 
  Copy, 
  ExternalLink, 
  LogOut, 
  Clover,
  Loader2,
  Check,
  AlertCircle
} from 'lucide-react';
import { useStore } from '../store/useStore';
import toast from 'react-hot-toast';

const Header: React.FC = () => {
  const { 
    isConnected, 
    address, 
    balance, 
    chainId,
    networkName,
    nativeSymbol,
    connectWallet, 
    disconnectWallet, 
    isLoading,
    switchToNeuraNetwork 
  } = useStore();
  const [showDropdown, setShowDropdown] = useState(false);
  const [copied, setCopied] = useState(false);

  const NEURA_CHAIN_ID = 267;
  const isWrongNetwork = isConnected && chainId !== NEURA_CHAIN_ID;

  const handleConnect = async () => {
    try {
      await connectWallet();
      toast.success('Carteira conectada!', {
        icon: '✅',
        style: {
          background: '#1E293B',
          color: '#fff',
        },
      });
    } catch (error) {
      toast.error('Falha ao conectar carteira');
    }
  };

  const handleDisconnect = () => {
    disconnectWallet();
    setShowDropdown(false);
    toast.success('Carteira desconectada');
  };

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success('Endereço copiado!');
    }
  };

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  useEffect(() => {
    const checkExistingConnection = async () => {
      if (window.ethereum && window.ethereum.selectedAddress && !isConnected) {
        try {
          await connectWallet();
        } catch (error) {
          console.log('Conexão existente não detectada');
        }
      }
    };
    
    checkExistingConnection();
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="relative">
              <motion.div
                className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Clover className="w-7 h-7 text-white" />
              </motion.div>
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">LuckyPool</h1>
              <p className="text-xs text-gray-400">Neura Testnet Lottery</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            {!isConnected ? (
              <motion.button
                onClick={handleConnect}
                disabled={isLoading}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg hover:shadow-primary/25 transition-all duration-300 disabled:opacity-50"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Wallet className="w-5 h-5" />
                )}
                {isLoading ? 'Conectando...' : 'Conectar Carteira'}
              </motion.button>
            ) : (
              <div className="relative">
                <motion.button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl glass-card hover:bg-surface-light/50 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="relative">
                    <div className={`w-8 h-8 rounded-lg ${isWrongNetwork ? 'bg-gradient-to-br from-warning to-orange-500' : 'bg-gradient-to-br from-primary to-secondary'} flex items-center justify-center`}>
                      <Wallet className="w-4 h-4 text-white" />
                    </div>
                    {isWrongNetwork && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-warning rounded-full border-2 border-surface" />
                    )}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium text-white">{formatAddress(address!)}</p>
                    <p className="text-xs text-gray-400">{balance.toFixed(4)} {nativeSymbol}</p>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
                </motion.button>

                <AnimatePresence>
                  {showDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-64 rounded-xl glass-card overflow-hidden shadow-xl"
                    >
                      <div className="p-4 border-b border-white/10">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-xs text-gray-400">Rede</p>
                          <div className={`px-2 py-1 rounded text-xs font-medium ${chainId === NEURA_CHAIN_ID ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'}`}>
                            {networkName}
                          </div>
                        </div>
                        <p className="text-sm text-white break-all font-mono">{address}</p>
                      </div>
                      
                      {isWrongNetwork && (
                        <div className="p-4 border-b border-warning/20 bg-warning/5">
                          <div className="flex items-center gap-2 mb-2">
                            <AlertCircle className="w-4 h-4 text-warning" />
                            <p className="text-xs text-warning font-medium">Rede incorreta</p>
                          </div>
                          <button
                            onClick={() => switchToNeuraNetwork()}
                            className="w-full py-2 text-xs bg-warning/20 hover:bg-warning/30 text-warning rounded-lg transition-colors"
                          >
                            Mudar para Neura Testnet
                          </button>
                        </div>
                      )}
                      
                      <div className="p-2">
                        <button
                          onClick={copyAddress}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5"
                        >
                          {copied ? (
                            <Check className="w-4 h-4 text-success" />
                          ) : (
                            <Copy className="w-4 h-4 text-gray-400" />
                          )}
                          <span className="text-sm text-gray-300">
                            {copied ? 'Copiado!' : 'Copiar Endereço'}
                          </span>
                        </button>
                        
                        <a
                          href={`https://testnet.explorer.neuraprotocol.io/address/${address}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-300">Ver no Explorer</span>
                        </a>
                        
                        <button
                          onClick={handleDisconnect}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-error/10 text-error"
                        >
                          <LogOut className="w-4 h-4" />
                          <span className="text-sm">Desconectar</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </header>
  );
};

export default Header;
import { create } from 'zustand';

export interface Ticket {
  id: string;
  numbers: number[];
  purchaseDate: Date;
  poolId: string;
  txHash: string;
}

export interface Pool {
  id: string;
  name: string;
  prizePool: number;
  ticketPrice: number;
  participants: number;
  maxParticipants: number;
  endTime: Date;
  status: 'active' | 'drawing' | 'completed';
  winningNumbers?: number[];
  winner?: string;
}

export interface Transaction {
  id: string;
  type: 'purchase' | 'win' | 'refund';
  amount: number;
  timestamp: Date;
  txHash: string;
  status: 'pending' | 'confirmed' | 'failed';
}

interface WalletState {
  isConnected: boolean;
  address: string | null;
  balance: number;
  chainId: number;
  networkName: string;
  nativeSymbol: string;
  tickets: Ticket[];
  transactions: Transaction[];
  pools: Pool[];
  selectedPool: Pool | null;
  isLoading: boolean;

  // Background theme
  background: 'neura' | 'light';
  setBackground: (bg: 'neura' | 'light') => void;

  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  switchToNeuraNetwork: () => Promise<void>;
  purchaseTicket: (poolId: string, numbers: number[]) => Promise<void>;
  selectPool: (pool: Pool) => void;
  refreshPools: () => void;
  refreshBalance: () => Promise<void>;
}

const mockPools: Pool[] = [
  {
    id: '1',
    name: 'Mega Jackpot',
    prizePool: 125.5,
    ticketPrice: 0.1,
    participants: 847,
    maxParticipants: 1000,
    endTime: new Date(Date.now() + 86400000 * 2),
    status: 'active',
  },
  {
    id: '2',
    name: 'Daily Draw',
    prizePool: 15.8,
    ticketPrice: 0.01,
    participants: 234,
    maxParticipants: 500,
    endTime: new Date(Date.now() + 43200000),
    status: 'active',
  },
  {
    id: '3',
    name: 'Weekly Fortune',
    prizePool: 450.2,
    ticketPrice: 0.5,
    participants: 156,
    maxParticipants: 200,
    endTime: new Date(Date.now() + 86400000 * 5),
    status: 'active',
  },
  {
    id: '4',
    name: 'Flash Pool',
    prizePool: 5.2,
    ticketPrice: 0.005,
    participants: 89,
    maxParticipants: 100,
    endTime: new Date(Date.now() + 3600000),
    status: 'drawing',
  },
  {
    id: '5',
    name: 'Premium Elite',
    prizePool: 1250.0,
    ticketPrice: 1.0,
    participants: 45,
    maxParticipants: 50,
    endTime: new Date(Date.now() - 86400000),
    status: 'completed',
    winningNumbers: [7, 14, 21, 35, 42],
    winner: '0x742d...3f8a',
  },
];

const NEURA_CONFIG = {
  chainId: 267,
  chainName: 'Neura Testnet',
  nativeCurrency: {
    name: 'Neura',
    symbol: 'tNEURA',
    decimals: 18,
  },
  rpcUrls: ['https://rpc.ankr.com/neura_testnet'],
  blockExplorerUrls: ['https://testnet.explorer.neuraprotocol.io'],
};

const getEthereumProvider = (): any => {
  if (typeof window === 'undefined' || !window.ethereum) {
    return null;
  }

  const { ethereum } = window;

  if (ethereum.isMetaMask) {
    return ethereum;
  }

  if (ethereum.providers && Array.isArray(ethereum.providers)) {
    const metamaskProvider = ethereum.providers.find((p: any) => p.isMetaMask);
    if (metamaskProvider) {
      return metamaskProvider;
    }
    return ethereum.providers[0];
  }

  return ethereum;
};

const generateMockAddress = () => {
  const chars = '0123456789abcdef';
  let address = '0x';
  for (let i = 0; i < 40; i++) {
    address += chars[Math.floor(Math.random() * chars.length)];
  }
  return address;
};

const generateTxHash = () => {
  const chars = '0123456789abcdef';
  let hash = '0x';
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
};

export const useStore = create<WalletState>((set, get) => ({
  isConnected: false,
  address: null,
  balance: 0,
  chainId: 1,
  networkName: 'Mainnet',
  nativeSymbol: 'ETH',
  tickets: [],
  transactions: [],
  pools: mockPools,
  selectedPool: null,
  isLoading: false,

  background: 'neura',
  setBackground: (bg) => set({ background: bg }),

  connectWallet: async () => {
    set({ isLoading: true });

    try {
      const provider = getEthereumProvider();

      if (provider) {
        try {
          if (provider.removeAllListeners) {
            provider.removeAllListeners('accountsChanged');
            provider.removeAllListeners('chainChanged');
          }
        } catch (e) {
          console.log('Não foi possível limpar listeners anteriores:', e);
        }

        await new Promise((resolve) => setTimeout(resolve, 300));

        const accounts = await provider.request({
          method: 'eth_requestAccounts',
        });

        const address = accounts[0];

        const chainIdHex = await provider.request({
          method: 'eth_chainId',
        });
        const chainId = parseInt(chainIdHex, 16);

        const handleAccountsChanged = (accounts: string[]) => {
          if (accounts.length === 0) {
            get().disconnectWallet();
          } else {
            set({ address: accounts[0] });
            get().refreshBalance();
          }
        };

        const handleChainChanged = (chainIdHex: string) => {
          const newChainId = parseInt(chainIdHex, 16);
          set({ chainId: newChainId });
          window.location.reload();
        };

        if (provider.removeListener) {
          provider.removeListener('accountsChanged', handleAccountsChanged);
          provider.removeListener('chainChanged', handleChainChanged);
        }

        provider.on('accountsChanged', handleAccountsChanged);
        provider.on('chainChanged', handleChainChanged);

        let networkName = 'Unknown Network';
        let nativeSymbol = 'ETH';

        if (chainId === NEURA_CONFIG.chainId) {
          networkName = NEURA_CONFIG.chainName;
          nativeSymbol = NEURA_CONFIG.nativeCurrency.symbol;
        } else if (chainId === 1) {
          networkName = 'Ethereum Mainnet';
          nativeSymbol = 'ETH';
        } else if (chainId === 11155111) {
          networkName = 'Sepolia Testnet';
          nativeSymbol = 'SepoliaETH';
        }

        const balanceHex = await provider.request({
          method: 'eth_getBalance',
          params: [address, 'latest'],
        });
        const balance = parseInt(balanceHex, 16) / Math.pow(10, 18);

        const mockTickets: Ticket[] = [
          {
            id: '1',
            numbers: [7, 14, 21, 28, 35],
            purchaseDate: new Date(Date.now() - 86400000),
            poolId: '1',
            txHash: generateTxHash(),
          },
          {
            id: '2',
            numbers: [3, 11, 22, 33, 44],
            purchaseDate: new Date(Date.now() - 172800000),
            poolId: '2',
            txHash: generateTxHash(),
          },
        ];

        const mockTransactions: Transaction[] = [
          {
            id: '1',
            type: 'purchase',
            amount: 0.1,
            timestamp: new Date(Date.now() - 86400000),
            txHash: generateTxHash(),
            status: 'confirmed',
          },
          {
            id: '2',
            type: 'purchase',
            amount: 0.01,
            timestamp: new Date(Date.now() - 172800000),
            txHash: generateTxHash(),
            status: 'confirmed',
          },
          {
            id: '3',
            type: 'win',
            amount: 2.5,
            timestamp: new Date(Date.now() - 259200000),
            txHash: generateTxHash(),
            status: 'confirmed',
          },
        ];

        set({
          isConnected: true,
          address,
          balance,
          chainId,
          networkName,
          nativeSymbol,
          tickets: mockTickets,
          transactions: mockTransactions,
          isLoading: false,
        });
      } else {
        console.log('MetaMask não encontrado. Usando modo demo.');
        await new Promise((resolve) => setTimeout(resolve, 1500));

        const mockAddress = generateMockAddress();
        const mockBalance = Math.random() * 10 + 1;

        const mockTickets: Ticket[] = [
          {
            id: '1',
            numbers: [7, 14, 21, 28, 35],
            purchaseDate: new Date(Date.now() - 86400000),
            poolId: '1',
            txHash: generateTxHash(),
          },
          {
            id: '2',
            numbers: [3, 11, 22, 33, 44],
            purchaseDate: new Date(Date.now() - 172800000),
            poolId: '2',
            txHash: generateTxHash(),
          },
        ];

        const mockTransactions: Transaction[] = [
          {
            id: '1',
            type: 'purchase',
            amount: 0.1,
            timestamp: new Date(Date.now() - 86400000),
            txHash: generateTxHash(),
            status: 'confirmed',
          },
          {
            id: '2',
            type: 'purchase',
            amount: 0.01,
            timestamp: new Date(Date.now() - 172800000),
            txHash: generateTxHash(),
            status: 'confirmed',
          },
          {
            id: '3',
            type: 'win',
            amount: 2.5,
            timestamp: new Date(Date.now() - 259200000),
            txHash: generateTxHash(),
            status: 'confirmed',
          },
        ];

        set({
          isConnected: true,
          address: mockAddress,
          balance: mockBalance,
          chainId: NEURA_CONFIG.chainId,
          networkName: NEURA_CONFIG.chainName,
          nativeSymbol: NEURA_CONFIG.nativeCurrency.symbol,
          tickets: mockTickets,
          transactions: mockTransactions,
          isLoading: false,
        });
      }
    } catch (error: any) {
      console.error('Erro ao conectar carteira:', error);

      if (error.code === 4001) {
        alert('Usuário rejeitou a conexão da carteira.');
      } else if (error.code === -32002) {
        alert('Por favor, abra a extensão MetaMask e conclua a conexão pendente.');
      }

      set({ isLoading: false });
    }
  },

  switchToNeuraNetwork: async () => {
    try {
      const provider = getEthereumProvider();
      if (provider) {
        await provider.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: `0x${NEURA_CONFIG.chainId.toString(16)}` }],
        });

        const state = get();
        if (state.isConnected && state.address) {
          await get().refreshBalance();
        }

        return true;
      }
    } catch (switchError: any) {
      if (switchError.code === 4902) {
        try {
          const provider = getEthereumProvider();
          if (provider) {
            await provider.request({
              method: 'wallet_addEthereumChain',
              params: [NEURA_CONFIG],
            });
            return true;
          }
        } catch (addError) {
          console.error('Error adding Neura network:', addError);
        }
      }
      console.error('Error switching to Neura network:', switchError);
    }
    return false;
  },

  disconnectWallet: () => {
    set({
      isConnected: false,
      address: null,
      balance: 0,
      chainId: 1,
      networkName: 'Mainnet',
      nativeSymbol: 'ETH',
      tickets: [],
      transactions: [],
      selectedPool: null,
    });
  },

  purchaseTicket: async (poolId: string, numbers: number[]) => {
    set({ isLoading: true });

    const state = get();
    if (state.chainId !== NEURA_CONFIG.chainId) {
      const switched = await get().switchToNeuraNetwork();
      if (!switched) {
        set({ isLoading: false });
        throw new Error('Please switch to Neura Testnet to purchase tickets');
      }
    }

    await new Promise((resolve) => setTimeout(resolve, 2000));

    const pool = get().pools.find((p) => p.id === poolId);
    if (!pool) {
      set({ isLoading: false });
      throw new Error('Pool not found');
    }

    const newTicket: Ticket = {
      id: Date.now().toString(),
      numbers,
      purchaseDate: new Date(),
      poolId,
      txHash: generateTxHash(),
    };

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: 'purchase',
      amount: pool.ticketPrice,
      timestamp: new Date(),
      txHash: newTicket.txHash,
      status: 'confirmed',
    };

    const updatedPools = get().pools.map((p) =>
      p.id === poolId
        ? {
            ...p,
            participants: p.participants + 1,
            prizePool: p.prizePool + pool.ticketPrice * 0.9,
          }
        : p
    );

    set((state) => ({
      tickets: [...state.tickets, newTicket],
      transactions: [newTransaction, ...state.transactions],
      balance: state.balance - pool.ticketPrice,
      pools: updatedPools,
      isLoading: false,
    }));
  },

  selectPool: (pool: Pool) => {
    set({ selectedPool: pool });
  },

  refreshPools: () => {
    set((state) => ({
      pools: state.pools.map((pool) => ({
        ...pool,
        participants:
          pool.status === 'active'
            ? Math.min(pool.participants + Math.floor(Math.random() * 5), pool.maxParticipants)
            : pool.participants,
        prizePool:
          pool.status === 'active'
            ? pool.prizePool + Math.random() * pool.ticketPrice * 5
            : pool.prizePool,
      })),
    }));
  },

  refreshBalance: async () => {
    const state = get();
    const provider = getEthereumProvider();
    if (state.isConnected && state.address && provider) {
      try {
        const balanceHex = await provider.request({
          method: 'eth_getBalance',
          params: [state.address, 'latest'],
        });
        const balance = parseInt(balanceHex, 16) / Math.pow(10, 18);

        set({ balance });
      } catch (error) {
        console.error('Error refreshing balance:', error);
      }
    }
  },
}));
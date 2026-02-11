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
  tickets: Ticket[];
  transactions: Transaction[];
  pools: Pool[];
  selectedPool: Pool | null;
  isLoading: boolean;
  
  // Actions
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  purchaseTicket: (poolId: string, numbers: number[]) => Promise<void>;
  selectPool: (pool: Pool) => void;
  refreshPools: () => void;
}

// Mock data for pools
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
  tickets: [],
  transactions: [],
  pools: mockPools,
  selectedPool: null,
  isLoading: false,

  connectWallet: async () => {
    set({ isLoading: true });
    
    // Simulate wallet connection delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockAddress = generateMockAddress();
    const mockBalance = Math.random() * 10 + 1;
    
    // Generate some mock tickets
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
      chainId: 1,
      tickets: mockTickets,
      transactions: mockTransactions,
      isLoading: false,
    });
  },

  disconnectWallet: () => {
    set({
      isConnected: false,
      address: null,
      balance: 0,
      tickets: [],
      transactions: [],
      selectedPool: null,
    });
  },

  purchaseTicket: async (poolId: string, numbers: number[]) => {
    set({ isLoading: true });
    
    // Simulate transaction delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const pool = get().pools.find(p => p.id === poolId);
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

    // Update pool participants
    const updatedPools = get().pools.map(p => 
      p.id === poolId 
        ? { ...p, participants: p.participants + 1, prizePool: p.prizePool + pool.ticketPrice * 0.9 }
        : p
    );

    set(state => ({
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
    // Simulate pool refresh with updated data
    set(state => ({
      pools: state.pools.map(pool => ({
        ...pool,
        participants: pool.status === 'active' 
          ? Math.min(pool.participants + Math.floor(Math.random() * 5), pool.maxParticipants)
          : pool.participants,
        prizePool: pool.status === 'active'
          ? pool.prizePool + Math.random() * pool.ticketPrice * 5
          : pool.prizePool,
      })),
    }));
  },
}));

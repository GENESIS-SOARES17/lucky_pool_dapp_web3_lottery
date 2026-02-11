// Função segura para obter o provider Ethereum
export const getEthereumProvider = () => {
  // Verifica se já existe um provider
  if (window.ethereum) {
    console.log('Ethereum provider já está disponível');
    return window.ethereum;
  }

  // Tenta injetar apenas se não existir (evita redefinição)
  try {
    if (typeof window.ethereum === 'undefined') {
      console.log('Nenhum provider Ethereum encontrado');
      return null;
    }
  } catch (error) {
    console.warn('Erro ao acessar window.ethereum:', error);
    return null;
  }
  
  return window.ethereum;
};

// Função para detectar múltiplas carteiras
export const detectWallets = (): string[] => {
  const wallets: string[] = [];
  
  if (window.ethereum) {
    wallets.push('MetaMask');
  }
  
  if (window.web3) {
    wallets.push('Web3');
  }
  
  // Detectar outras carteiras conhecidas
  const knownWallets = ['coinbaseWalletExtension', 'trustwallet', 'braveWallet'];
  knownWallets.forEach(wallet => {
    if ((window as any)[wallet]) {
      wallets.push(wallet);
    }
  });
  
  console.log(`Carteiras detectadas: ${wallets.length}`);
  return wallets;
};

// Interface para o resultado da inicialização
interface EthereumResult {
  success: boolean;
  account?: string;
  provider?: any;
  error?: string;
}

// Função para inicializar conexão segura
export const initializeEthereum = async (): Promise<EthereumResult> => {
  try {
    const provider = getEthereumProvider();
    
    if (!provider) {
      throw new Error('Nenhuma carteira Ethereum encontrada');
    }
    
    // Solicita conexão da conta
    const accounts = await provider.request({ 
      method: 'eth_requestAccounts' 
    });
    
    console.log('Conectado com sucesso:', accounts[0]);
    return {
      success: true,
      account: accounts[0],
      provider: provider
    };
  } catch (error: any) {
    console.error('Erro ao conectar com Ethereum:', error);
    return {
      success: false,
      error: error.message
    };
  }
};
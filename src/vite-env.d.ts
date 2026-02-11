/// <reference types="vite/client" />

interface EthereumProvider {
  isMetaMask?: boolean;
  isStatus?: boolean;
  isCoinbaseWallet?: boolean;
  isTrust?: boolean;
  isImToken?: boolean;
  isTokenPocket?: boolean;
  isRabby?: boolean;
  host?: string;
  path?: string;
  sendAsync?: (request: { method: string; params?: Array<any> }, callback: (error: any, response: any) => void) => void;
  send?: (request: { method: string; params?: Array<any> }, callback: (error: any, response: any) => void) => void;
  request: (args: { method: string; params?: any[] }) => Promise<any>;
  on: (event: string, callback: (...args: any[]) => void) => void;
  removeListener: (event: string, callback: (...args: any[]) => void) => void;
  removeAllListeners?: (event: string) => void;
  autoRefreshOnNetworkChange?: boolean;
  providers?: EthereumProvider[];
  selectedAddress?: string | null;
  chainId?: string;
  _metamask?: {
    isUnlocked?: () => Promise<boolean>;
  };
}

interface Window {
  ethereum?: EthereumProvider;
}
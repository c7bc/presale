import { 
  Connection, 
  Transaction, 
  PublicKey, 
  TransactionSignature, 
  Commitment, 
  Blockhash,
  BlockheightBasedTransactionConfirmationStrategy,
  SendOptions
} from '@solana/web3.js';

// Interface para o Phantom Wallet (em vez de modificar Window diretamente)
// Isso evita conflitos com outras definições de @particle-network/auth
interface PhantomWallet {
  isPhantom?: boolean;
  isConnected: boolean;
  connect: () => Promise<{ publicKey: PublicKey }>;
  disconnect: () => Promise<void>;
  signAndSendTransaction: (
    transaction: Transaction,
    options?: SendOptions
  ) => Promise<{ signature: TransactionSignature }>;
}

// Type guard para verificar se um objeto é um PhantomWallet
function isPhantomWallet(obj: unknown): obj is PhantomWallet {
  return Boolean(
    obj && 
    typeof obj === 'object' && 
    'isPhantom' in obj &&
    'signAndSendTransaction' in obj
  );
}

// Tipo para os endpoints RPC
interface RpcEndpoint {
  http: string;
  ws: string;
}

// Array of Mainnet RPC endpoints with WebSocket support
const RPC_ENDPOINTS: RpcEndpoint[] = [
  // QuikNode (priority 1)
  {
    http: 'https://frosty-wiser-energy.solana-mainnet.quiknode.pro/e4ddcf68b8e8655b8f0aa0ed885df93217b30f61/',
    ws: 'wss://frosty-wiser-energy.solana-mainnet.quiknode.pro/e4ddcf68b8e8655b8f0aa0ed885df93217b30f61/'
  },
  // Helius (priority 2)
  {
    http: 'https://mainnet.helius-rpc.com/?api-key=3793cc98-271f-41d1-b39f-a28e57f91449',
    ws: 'wss://mainnet.helius-rpc.com/ws?api-key=3793cc98-271f-41d1-b39f-a28e57f91449'
  },
  // Extrnode (priority 3)
  {
    http: 'https://solana-mainnet.rpc.extrnode.com',
    ws: 'wss://solana-mainnet.rpc.extrnode.com/ws'
  },
  // Other endpoints (backup)
  {
    http: 'https://solana-mainnet.wallet.brave.com/',
    ws: 'wss://solana-mainnet.wallet.brave.com/'
  },
  {
    http: 'https://rpc.ankr.com/solana',
    ws: 'wss://rpc.ankr.com/solana/ws'
  },
  {
    http: 'https://solana-api.projectserum.com',
    ws: 'wss://solana-api.projectserum.com/ws'
  },
  {
    http: 'https://solana.public-rpc.com',
    ws: 'wss://solana.public-rpc.com/ws'
  },
  {
    http: 'https://free.rpcpool.com',
    ws: 'wss://free.rpcpool.com/ws'
  },
  {
    http: 'https://mainnet.rpcpool.com',
    ws: 'wss://mainnet.rpcpool.com/ws'
  },
  {
    http: 'https://solana.cloudchaos.tech',
    ws: 'wss://solana.cloudchaos.tech/ws'
  },
  {
    http: 'https://mainnet.shyft.network',
    ws: 'wss://mainnet.shyft.network/ws'
  },
  {
    http: 'https://ssc-dao.genesysgo.net/',
    ws: 'wss://ssc-dao.genesysgo.net/ws'
  }
];

// Interface para o wallet adapter
interface WalletAdapter {
  publicKey: PublicKey;
  sendTransaction: (
    transaction: Transaction,
    connection: Connection,
    options?: SendOptions
  ) => Promise<TransactionSignature>;
}

// Tipo para SendTransaction que especifica sua assinatura exata
type SendTransactionFunction = (
  transaction: Transaction,
  connection: Connection,
  options?: SendOptions
) => Promise<TransactionSignature>;

// Resultado do getLatestBlockhash
interface BlockhashWithExpiryBlockHeight {
  blockhash: Blockhash;
  lastValidBlockHeight: number;
}

// Resultado de confirmTransaction
interface TransactionConfirmation {
  context: {
    slot: number;
  };
  value: {
    err: unknown | null;
  };
}

// Opções para envio de transação
interface TransactionSendOptions extends SendOptions {
  skipPreflight?: boolean;
  preflightCommitment?: Commitment;
  maxRetries?: number;
}

// Tipo específico para erros de conexão
interface ConnectionError extends Error {
  code?: string | number;
  name: string;
  message: string;
}

class RobustConnection {
  private connections: Connection[];
  private currentIndex: number;
  private lastFailTime: Record<string, number>;

  constructor() {
    this.connections = RPC_ENDPOINTS.map(endpoint => new Connection(
      endpoint.http, 
      {
        commitment: 'confirmed' as Commitment,
        wsEndpoint: endpoint.ws,
        disableRetryOnRateLimit: false
      }
    ));
    this.currentIndex = 0;
    this.lastFailTime = {};
    RPC_ENDPOINTS.forEach(endpoint => {
      this.lastFailTime[endpoint.http] = 0;
    });
  }

  getCurrentConnection(): Connection {
    return this.connections[this.currentIndex];
  }

  getCurrentEndpoint(): RpcEndpoint {
    return RPC_ENDPOINTS[this.currentIndex];
  }

  rotateEndpoint(): Connection {
    const now = Date.now();
    let attemptCount = 0;
    
    while (attemptCount < this.connections.length) {
      this.currentIndex = (this.currentIndex + 1) % this.connections.length;
      const endpoint = RPC_ENDPOINTS[this.currentIndex];
      
      if (now - this.lastFailTime[endpoint.http] > 5 * 60 * 1000) {
        console.log(`Switching to RPC endpoint: ${endpoint.http}`);
        return this.connections[this.currentIndex];
      }
      
      attemptCount++;
    }
    
    return this.connections[this.currentIndex];
  }

  /**
   * Updated transaction method compatible with Phantom and other wallets
   * This method should be used instead of signTransaction + sendRawTransaction to avoid scam alerts
   */
  async sendTransaction(
    transaction: Transaction, 
    wallet: WalletAdapter | { publicKey: PublicKey; sendTransaction: SendTransactionFunction }, 
    options: TransactionSendOptions = {}
  ): Promise<TransactionSignature> {
    let lastError: ConnectionError | null = null;
    let attempts = 0;
    
    // Check if feePayer is configured
    if (!transaction.feePayer) {
      throw new Error('Transaction feePayer must be set before sending');
    }
    
    // Update recent blockhash for each attempt
    try {
      const { blockhash, lastValidBlockHeight } = await this.getLatestBlockhash('confirmed');
      transaction.recentBlockhash = blockhash;
      
      // Phantom: direct use of signAndSendTransaction
      const phantomWallet = typeof window !== 'undefined' ? window.solana : undefined;
      if (phantomWallet && isPhantomWallet(phantomWallet)) {
        console.log("[Transaction] Detected Phantom wallet, using signAndSendTransaction directly...");
        
        // Ensure the Phantom provider is connected
        if (!phantomWallet.isConnected) {
          await phantomWallet.connect();
        }
        
        // Use Phantom's signAndSendTransaction directly
        const { signature } = await phantomWallet.signAndSendTransaction(transaction, {
          skipPreflight: options.skipPreflight || false,
          preflightCommitment: options.preflightCommitment || 'confirmed',
          maxRetries: options.maxRetries || 3,
        });
        
        console.log(`[Transaction] Transaction sent via Phantom with signature: ${signature}`);
        
        // Wait for transaction confirmation
        const connection = this.getCurrentConnection();
        const confirmation = await connection.confirmTransaction({
          signature,
          blockhash,
          lastValidBlockHeight
        } as BlockheightBasedTransactionConfirmationStrategy, 'confirmed');
        
        if (confirmation.value.err) {
          throw new Error(`Transaction failed on blockchain: ${String(confirmation.value.err)}`);
        }
        
        return signature;
      } 
      // For other wallets: use Wallet Adapter
      else if (wallet && typeof wallet.sendTransaction === 'function') {
        console.log("[Transaction] Using wallet adapter sendTransaction for non-Phantom wallet...");
        const connection = this.getCurrentConnection();
        const signature = await wallet.sendTransaction(transaction, connection, {
          skipPreflight: options.skipPreflight || false,
          preflightCommitment: options.preflightCommitment || 'confirmed',
          maxRetries: options.maxRetries || 3,
        });
        
        console.log(`[Transaction] Transaction sent via wallet adapter with signature: ${signature}`);
        
        // Wait for transaction confirmation
        const confirmation = await connection.confirmTransaction({
          signature,
          blockhash,
          lastValidBlockHeight
        } as BlockheightBasedTransactionConfirmationStrategy, 'confirmed');
        
        if (confirmation.value.err) {
          throw new Error(`Transaction failed on blockchain: ${String(confirmation.value.err)}`);
        }
        
        return signature;
      } 
      // Fallback to manual sending (not recommended - may trigger scam alerts)
      else {
        console.warn("[Transaction] No wallet method available, using manual sending (not recommended)");
        return await this.sendRawTransaction(transaction.serialize(), options);
      }
    } catch (error) {
      lastError = error as ConnectionError;
      console.error(`[Transaction] Error sending transaction: ${lastError.message}`);
      
      if (lastError.message.includes('403') || 
          lastError.message.includes('forbidden') || 
          lastError.message.includes('ECONNREFUSED') || 
          lastError.message.includes('timeout')) {
        const endpoint = RPC_ENDPOINTS[this.currentIndex];
        this.lastFailTime[endpoint.http] = Date.now();
        this.rotateEndpoint();
        attempts++;
      } else {
        // For other errors, don't retry
        throw error;
      }
    }
    
    throw lastError || new Error('Failed to send transaction');
  }

  async sendRawTransaction(
    rawTransaction: Uint8Array, 
    options: TransactionSendOptions = {}
  ): Promise<TransactionSignature> {
    let lastError: ConnectionError | null = null;
    let attempts = 0;
    
    while (attempts < this.connections.length * 2) {
      try {
        const connection = this.connections[this.currentIndex];
        const signature = await connection.sendRawTransaction(rawTransaction, options);
        console.log(`[Transaction] Transaction sent successfully via ${RPC_ENDPOINTS[this.currentIndex].http}`);
        return signature;
      } catch (error) {
        lastError = error as ConnectionError;
        console.error(`[Transaction] RPC error (attempt ${attempts + 1}): ${lastError.message}`);
        
        if (lastError.message.includes('403') || 
            lastError.message.includes('forbidden') || 
            lastError.message.includes('ECONNREFUSED') || 
            lastError.message.includes('timeout')) {
          const endpoint = RPC_ENDPOINTS[this.currentIndex];
          this.lastFailTime[endpoint.http] = Date.now();
          this.rotateEndpoint();
        }
        
        attempts++;
      }
    }
    
    throw lastError || new Error('All RPC endpoints failed');
  }

  async getLatestBlockhash(commitment: Commitment): Promise<BlockhashWithExpiryBlockHeight> {
    let lastError: ConnectionError | null = null;
    let attempts = 0;
    
    while (attempts < this.connections.length) {
      try {
        return await this.connections[this.currentIndex].getLatestBlockhash(commitment);
      } catch (error) {
        lastError = error as ConnectionError;
        this.rotateEndpoint();
        attempts++;
      }
    }
    
    throw lastError || new Error('Failed to get blockhash');
  }
  
  async getBalance(publicKey: PublicKey): Promise<number> {
    let lastError: ConnectionError | null = null;
    let attempts = 0;
    
    while (attempts < this.connections.length) {
      try {
        return await this.connections[this.currentIndex].getBalance(publicKey);
      } catch (error) {
        lastError = error as ConnectionError;
        this.rotateEndpoint();
        attempts++;
      }
    }
    
    throw lastError || new Error('Failed to get balance');
  }
  
  /**
   * Unified method for transaction confirmation
   */
  async confirmTransaction(
    signature: TransactionSignature | BlockheightBasedTransactionConfirmationStrategy, 
    commitment: Commitment = 'confirmed'
  ): Promise<TransactionConfirmation> {
    let lastError: ConnectionError | null = null;
    let attempts = 0;
    
    while (attempts < this.connections.length) {
      try {
        const connection = this.connections[this.currentIndex];
        
        if (typeof signature === 'string') {
          // Caso seja apenas a signature
          const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash(commitment);
          
          return await connection.confirmTransaction({
            signature,
            blockhash,
            lastValidBlockHeight
          } as BlockheightBasedTransactionConfirmationStrategy, commitment);
        } else {
          // Caso seja o objeto completo BlockheightBasedTransactionConfirmationStrategy
          return await connection.confirmTransaction(signature, commitment);
        }
      } catch (error) {
        lastError = error as ConnectionError;
        this.rotateEndpoint();
        attempts++;
      }
    }
    
    throw lastError || new Error('Failed to confirm transaction');
  }
}

// Exportar uma instância da classe para ser usada em todo o aplicativo
export const robustConnection = new RobustConnection();
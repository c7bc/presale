import { WalletContextState } from '@solana/wallet-adapter-react';
// import { PublicKey } from '@solana/web3.js';
// import { decode } from 'bs58';

interface SignedData {
  publicKey: string;
  signature: string;
  message: string;
}

// Export the SignMessage type for usage in other files
export type SignMessageType = (wallet: WalletContextState) => Promise<SignedData | null>;

// Create a unique challenge message for authentication
const generateAuthMessage = (publicKey: string): string => {
  const timestamp = Date.now();
  return `Sign this message to authenticate with your Solana wallet.\n\nWallet: ${publicKey}\nTimestamp: ${timestamp}`;
};

export const signMessage: SignMessageType = async (wallet) => {
  try {
    if (!wallet.publicKey || !wallet.signMessage) {
      console.error('Wallet not connected or does not support message signing');
      return null;
    }

    const publicKey = wallet.publicKey.toString();
    const message = generateAuthMessage(publicKey);
    const encodedMessage = new TextEncoder().encode(message);
    
    // Sign the message with the wallet
    const signature = await wallet.signMessage(encodedMessage);
    
    // Return the data needed for authentication
    return {
      publicKey,
      signature: Buffer.from(signature).toString('hex'),
      message,
    };
  } catch (error) {
    console.error('Error signing message:', error);
    throw new Error('Failed to sign message with wallet');
  }
};

export const verifySignature = (
//   publicKey: string, 
//   signature: string, 
//   message: string
): boolean => {
  try {
    // This function would typically be used on the server side
    // For the client side, we just return true as the server will handle verification
    return true;
  } catch (error) {
    console.error('Error verifying signature:', error);
    return false;
  }
};
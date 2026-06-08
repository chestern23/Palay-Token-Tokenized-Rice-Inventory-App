'use client';
import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';

interface WalletContextType {
  publicKey: string | null;
  connecting: boolean;
  error: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const connect = useCallback(async () => {
    if (typeof window === 'undefined') return;
    
    setConnecting(true);
    setError(null);
    try {
      const freighter = await import('@stellar/freighter-api');
      
      const isConnected = await freighter.isConnected();
      if (!isConnected) {
        throw new Error('Freighter extension not found. Please install it.');
      }

      const allowed = await freighter.setAllowed();
      if (!allowed) {
        throw new Error('Access denied. Please allow the site in Freighter.');
      }

      const addressResult = await freighter.getAddress();
      if (addressResult.error) {
        throw new Error(addressResult.error);
      }
      
      if (!addressResult.address) {
        throw new Error('No address selected in Freighter.');
      }

      setPublicKey(addressResult.address);
    } catch (e: any) {
      console.error('Freighter Error:', e);
      setError(e.message || 'Failed to connect');
    } finally {
      setConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => setPublicKey(null), []);

  return (
    <WalletContext.Provider value={{ publicKey, connecting, error, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}

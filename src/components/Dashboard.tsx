'use client';
import { useState, useCallback } from 'react';
import ConnectWallet from '@/components/ConnectWallet';
import InventoryCard from '@/components/InventoryCard';
import TransferRice from '@/components/TransferRice';
import FundAccount from '@/components/FundAccount';
import { useWallet } from '@/hooks/useWallet';

export default function Dashboard() {
  const { publicKey, connecting } = useWallet();
  const [refreshKey, setRefreshKey] = useState(0);

  const refreshBalances = useCallback(() => setRefreshKey(k => k + 1), []);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-center mb-10 pb-6 border-b border-stone-200">
        <div>
          <h1 className="text-3xl font-black text-amber-900 tracking-tight">PalayToken</h1>
          <p className="text-sm text-stone-500 font-medium">Tokenized Rice Inventory System</p>
        </div>
        <ConnectWallet />
      </header>

      {!publicKey && !connecting ? (
        <section className="text-center py-20 px-8 bg-white border-2 border-stone-100 rounded-2xl shadow-sm">
          <div className="mb-6 inline-flex p-4 bg-amber-50 rounded-full">
            <span className="text-4xl">🌾</span>
          </div>
          <h2 className="text-xl font-bold text-stone-800 mb-2">Connect Your Warehouse Wallet</h2>
          <p className="text-stone-500 mb-8 max-w-sm mx-auto">
            Connect your Freighter wallet to manage your tokenized rice inventory and warehouse receipts on Stellar.
          </p>
          <p className="text-xs text-stone-400">
            Don't have Freighter?{' '}
            <a
              href="https://freighter.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-600 font-bold hover:underline"
            >
              Install the extension
            </a>
          </p>
        </section>
      ) : (
        <>
          {publicKey && (
            <>
              <FundAccount publicKey={publicKey} />

              <section>
                <div className="flex justify-between items-end mb-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-stone-400">Your Inventory</h3>
                  <button
                    onClick={refreshBalances}
                    className="text-xs font-bold text-amber-600 hover:text-amber-700 transition-colors flex items-center gap-1"
                  >
                    <span className="text-base">↺</span> Refresh Status
                  </button>
                </div>
                <InventoryCard key={refreshKey} publicKey={publicKey} />
              </section>

              <TransferRice publicKey={publicKey} />
            </>
          )}

          <footer className="pt-10 text-center">
            <p className="text-xs text-stone-400 italic">
              Idea #157: Rice warehouse receipt tokens for efficient Philippine inventory management.
            </p>
          </footer>
        </>
      )}
    </div>
  );
}

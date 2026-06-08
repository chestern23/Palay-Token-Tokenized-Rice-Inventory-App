'use client';
import { useState, useEffect } from 'react';
import { fetchInventory, type InventoryBalances } from '@/lib/balances';
import { createRiceTrustline, submitSignedTransaction, pollTransaction } from '@/lib/payment';
import { NETWORK_PASSPHRASE } from '@/lib/stellar';

export default function InventoryCard({ publicKey }: { publicKey: string }) {
  const [inventory, setInventory] = useState<InventoryBalances | null>(null);
  const [loading, setLoading] = useState(true);
  const [setupLoading, setSetupLoading] = useState(false);
  const [error, setError] = useState(false);

  const loadData = () => {
    if (!publicKey) return;
    setLoading(true);
    fetchInventory(publicKey)
      .then(setInventory)
      .catch((err) => {
        console.error("Inventory Fetch Error:", err);
        setError(true);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, [publicKey]);

  const handleSetup = async () => {
    setSetupLoading(true);
    try {
      const xdr = await createRiceTrustline(publicKey);
      const { signTransaction } = await import('@stellar/freighter-api');
      const result = await signTransaction(xdr, {
        networkPassphrase: process.env.NEXT_PUBLIC_NETWORK_PASSPHRASE,
      });
      const signedXdr = typeof result === 'string' ? result : (result as any).signedTxXdr;
      const hash = await submitSignedTransaction(signedXdr);
      await pollTransaction(hash);
      loadData(); // Refresh after setup
    } catch (e) {
      console.error("Setup Error:", e);
    } finally {
      setSetupLoading(false);
    }
  };

  if (!publicKey) return null;
  if (loading) return <p className="text-stone-400 animate-pulse">Scanning warehouse inventory...</p>;
  if (error || !inventory) return <p className="text-red-400 text-sm italic font-medium">Unable to load inventory status.</p>;

  return (
    <div className="space-y-6">
      {!inventory.hasRiceTrustline && (
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 animate-in fade-in zoom-in-95 duration-500">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></svg>
            </div>
            <div>
              <p className="text-sm font-bold text-amber-900">Wallet Not Ready</p>
              <p className="text-xs text-amber-700 font-medium">You need to enable RICE tokens to receive transfers.</p>
            </div>
          </div>
          <button
            onClick={handleSetup}
            disabled={setupLoading}
            className="w-full bg-amber-600 text-white font-bold py-3 rounded-xl hover:bg-amber-700 disabled:opacity-50 transition-all shadow-md active:scale-95 text-sm"
          >
            {setupLoading ? 'Enabling RICE...' : 'Enable Rice Tokens in Wallet'}
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-6 mt-2">
      <div className="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <p className="text-[10px] text-stone-400 uppercase font-bold tracking-wider">Network Asset</p>
        </div>
        <div className="flex items-baseline gap-1">
          <p className="text-3xl font-bold text-stone-900 tracking-tight">{inventory.xlm}</p>
          <p className="text-xs font-bold text-stone-400">XLM</p>
        </div>
      </div>
      
      <div className="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-amber-500" />
          <p className="text-[10px] text-stone-400 uppercase font-bold tracking-wider">Rice Inventory</p>
        </div>
        <div className="flex items-baseline gap-1">
          <p className="text-3xl font-bold text-amber-900 tracking-tight">{inventory.rice}</p>
          <p className="text-xs font-bold text-stone-400">KGS</p>
        </div>
      </div>
    </div>
  </div>
  );
}

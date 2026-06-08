'use client';
import { useState, useCallback, useEffect } from 'react';
import ConnectWallet from '@/components/ConnectWallet';
import InventoryCard from '@/components/InventoryCard';
import TransferRice from '@/components/TransferRice';
import DepositRice from '@/components/DepositRice';
import { useWallet } from '@/hooks/useWallet';

export default function Home() {
  const [hasMounted, setHasMounted] = useState(false);
  const { publicKey, connecting, connect } = useWallet();
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const refreshBalances = useCallback(() => setRefreshKey(k => k + 1), []);

  if (!hasMounted) {
    return (
      <main className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-amber-900 mx-auto"></div>
          <p className="mt-4 text-stone-500 font-medium">Starting PalayToken...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fafaf9] text-stone-900 selection:bg-amber-100 selection:text-amber-900">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <header className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-stone-900 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-stone-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8a7 7 0 0 1-10 10Z"/><path d="M12 22v-5"/><path d="m9 22-1.5-3"/><path d="m15 22 1.5-3"/></svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-stone-900 tracking-tighter leading-none">PalayToken</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mt-1">Stellar Inventory System</p>
            </div>
          </div>
          <ConnectWallet />
        </header>

        {!publicKey && !connecting ? (
          <section className="bg-white border border-stone-100 rounded-[2.5rem] p-12 text-center shadow-2xl shadow-stone-200/50 animate-in fade-in zoom-in-95 duration-1000 slide-in-from-bottom-4">
            <div className="mb-10 inline-flex p-8 bg-stone-50 rounded-[2.5rem] text-stone-900">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/></svg>
            </div>
            <h2 className="text-3xl font-bold text-stone-900 mb-4 tracking-tight">Digitize Your Harvest.</h2>
            <p className="text-stone-500 mb-10 max-w-sm mx-auto leading-relaxed font-medium">
              Convert your physical rice inventory into secure, tradable digital warehouse receipts on the Stellar network.
            </p>
            <div className="flex flex-col items-center gap-4">
              <button 
                onClick={connect}
                className="bg-stone-900 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-stone-800 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-stone-300"
              >
                Launch Dashboard
              </button>
              <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">
                Requires <a href="https://freighter.app" className="text-amber-600 hover:underline">Freighter Extension</a>
              </p>
            </div>
          </section>
        ) : (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-12 duration-1000 ease-out">
            {publicKey && (
              <>
                <div className="grid gap-6">
                  <DepositRice onRefresh={refreshBalances} />
                  
                  <div className="bg-white border border-stone-100 rounded-[2.5rem] p-8 shadow-xl shadow-stone-200/50">
                    <div className="flex justify-between items-center mb-6">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                        <h3 className="text-[11px] font-bold uppercase tracking-widest text-stone-400">Live Inventory</h3>
                      </div>
                      <button
                        onClick={refreshBalances}
                        className="text-[10px] font-bold text-stone-900 bg-stone-50 px-3 py-1.5 rounded-full hover:bg-stone-100 transition-colors uppercase tracking-widest"
                      >
                        Sync Data
                      </button>
                    </div>
                    <InventoryCard key={refreshKey} publicKey={publicKey} />
                  </div>

                  <TransferRice publicKey={publicKey} onRefresh={refreshBalances} />
                </div>
              </>
            )}

            <footer className="pt-12 text-center">
              <div className="h-[1px] w-12 bg-stone-100 mx-auto mb-8" />
              <p className="text-[10px] text-stone-300 font-bold uppercase tracking-[0.3em]">
                Stellar Asset #157 • Manila, PH
              </p>
            </footer>
          </div>
        )}
      </div>
    </main>
  );
}

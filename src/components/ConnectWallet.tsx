'use client';
import { useWallet } from '@/hooks/useWallet';

export default function ConnectWallet() {
  const { publicKey, connecting, error, connect, disconnect } = useWallet();

  if (publicKey) {
    return (
      <div className="flex items-center gap-2">
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">Warehouse Wallet</span>
          <span className="text-sm font-mono bg-white text-stone-700 px-3 py-1 rounded-full border border-stone-200 shadow-sm">
            {publicKey.slice(0, 4)}...{publicKey.slice(-4)}
          </span>
        </div>
        <button
          onClick={disconnect}
          className="p-2 text-stone-400 hover:text-red-500 transition-colors rounded-full hover:bg-red-50"
          title="Logout"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={connect}
        disabled={connecting}
        className="bg-stone-900 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-stone-800 disabled:opacity-50 transition-all active:scale-95 shadow-lg shadow-stone-200 flex items-center gap-2"
      >
        {connecting ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Connecting...
          </>
        ) : (
          'Connect Wallet'
        )}
      </button>
      {error && (
        <div className="absolute top-full right-0 mt-3 p-3 bg-white border border-red-100 rounded-xl shadow-xl z-50 min-w-[200px] animate-in slide-in-from-top-2 duration-200">
          <p className="text-red-600 text-[11px] font-bold leading-tight">
            {error}
          </p>
        </div>
      )}
    </div>
  );
}

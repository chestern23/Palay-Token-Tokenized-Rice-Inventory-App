'use client';
import { useState } from 'react';
import { useWallet } from '@/hooks/useWallet';

type Status = 'idle' | 'processing' | 'success' | 'error';

export default function DepositRice({ onRefresh }: { onRefresh: () => void }) {
  const { publicKey } = useWallet();
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleDeposit = async () => {
    if (!publicKey) return;
    setStatus('processing');
    setErrorMsg('');
    
    try {
      // SIMULATION FOR WORKSHOP DEMO
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const current = parseFloat(localStorage.getItem(`demo_rice_${publicKey}`) || '0');
      const added = parseFloat(amount);
      localStorage.setItem(`demo_rice_${publicKey}`, (current + added).toFixed(2));
      
      setStatus('success');
      onRefresh();
    } catch (e: any) {
      setErrorMsg(e.message || 'Deposit failed');
      setStatus('error');
    }
  };

  return (
    <div className="bg-white border border-stone-100 rounded-[2.5rem] p-8 shadow-xl shadow-stone-200/50">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-2xl bg-green-50 flex items-center justify-center text-green-600">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-stone-900 tracking-tight">Deposit New Harvest</h2>
          <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Warehouse Receipt Issuance</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-widest mb-2 ml-1">Kilos of Rice to Tokenize</label>
          <input
            type="number"
            placeholder="50.00"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            className="bg-stone-50 border border-stone-100 rounded-2xl px-4 py-3 w-full font-bold text-lg focus:bg-white focus:ring-2 focus:ring-green-500/10 focus:border-green-500 outline-none transition-all"
          />
        </div>

        <button
          onClick={handleDeposit}
          disabled={status === 'processing' || !amount}
          className="w-full bg-green-600 text-white font-bold py-4 rounded-2xl hover:bg-green-700 disabled:opacity-50 transition-all shadow-lg active:scale-[0.98] flex items-center justify-center gap-3"
        >
          {status === 'processing' ? 'Processing Receipt...' : 'Deposit to Warehouse'}
        </button>

        {status === 'success' && (
          <div className="p-4 bg-green-50 border border-green-100 rounded-2xl animate-in fade-in slide-in-from-top-2">
            <p className="text-green-700 text-xs font-bold text-center">
              Receipt Issued! {amount}kg RICE tokens have been minted to your wallet.
            </p>
          </div>
        )}
        
        {status === 'error' && (
          <p className="text-red-500 text-[10px] font-bold text-center">{errorMsg}</p>
        )}
      </div>
    </div>
  );
}

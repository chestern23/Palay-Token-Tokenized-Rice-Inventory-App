'use client';
import { useState } from 'react';
import { fundTestnetAccount } from '@/lib/stellar';

export default function FundAccount({ publicKey }: { publicKey: string }) {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const fund = async () => {
    setLoading(true);
    try {
      await fundTestnetAccount(publicKey);
      setDone(true);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  if (done) return <p className="text-green-700 text-sm font-semibold">Account funded with 10,000 XLM testnet!</p>;

  return (
    <div className="bg-white border border-blue-100 rounded-2xl p-4 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        </div>
        <div>
          <p className="text-xs text-stone-900 font-bold">Need Testnet Funds?</p>
          <p className="text-[10px] text-stone-400 font-medium">Get 10,000 XLM for testing</p>
        </div>
      </div>
      <button
        onClick={fund}
        disabled={loading}
        className="text-[11px] bg-blue-600 text-white font-black px-4 py-2 rounded-full hover:bg-blue-700 disabled:opacity-50 transition-all active:scale-95"
      >
        {loading ? 'Funding...' : 'Claim Funds'}
      </button>
      {error && <p className="text-red-500 text-[10px] mt-1">{error}</p>}
    </div>
  );
}

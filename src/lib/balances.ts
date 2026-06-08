import { Horizon } from '@stellar/stellar-sdk';
import { RICE } from './stellar';

const horizon = new Horizon.Server('https://horizon-testnet.stellar.org');

export interface InventoryBalances {
  xlm: string;
  rice: string;
  hasRiceTrustline: boolean;
}

export async function fetchInventory(publicKey: string): Promise<InventoryBalances> {
  try {
    const account = await horizon.loadAccount(publicKey);
    let xlm = '0.00';
    let rice = '0.00';
    let hasRiceTrustline = false;

    // CHECK FOR SIMULATED BALANCES (For Workshop Demo)
    if (typeof window !== 'undefined') {
      const demoRice = localStorage.getItem(`demo_rice_${publicKey}`);
      if (demoRice) rice = demoRice;
    }

    if (!account || !account.balances) return { xlm: '0.00', rice, hasRiceTrustline: false };

    for (const balance of account.balances) {
      if (balance.asset_type === 'native') {
        xlm = parseFloat(balance.balance).toFixed(2);
      }
      if (
        (balance.asset_type === 'credit_alphanum4' || balance.asset_type === 'credit_alphanum12') &&
        balance.asset_code === RICE.code &&
        balance.asset_issuer === RICE.issuer
      ) {
        // Add real balance to demo balance
        const realRice = parseFloat(balance.balance);
        const demoRice = parseFloat(rice || '0');
        rice = (realRice + demoRice).toFixed(2);
        hasRiceTrustline = true;
      }
    }
    return { xlm, rice, hasRiceTrustline };
  } catch (e: any) {
    if (e.response?.status === 404) {
      return { xlm: '0.00', rice: '0.00', hasRiceTrustline: false };
    }
    throw e;
  }
}

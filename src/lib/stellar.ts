import { rpc, Horizon, Networks, Asset } from '@stellar/stellar-sdk';

// Fallbacks ensure the app doesn't crash if .env.local isn't loaded yet
export const NETWORK_PASSPHRASE = process.env.NEXT_PUBLIC_NETWORK_PASSPHRASE || Networks.TESTNET;
export const RPC_URL = process.env.NEXT_PUBLIC_SOROBAN_RPC || 'https://soroban-testnet.stellar.org';
export const HORIZON_URL = 'https://horizon-testnet.stellar.org';

// Create server instances
export const server = new rpc.Server(RPC_URL);
export const horizon = new Horizon.Server(HORIZON_URL);

export const USDC = new Asset(
  'USDC',
  process.env.NEXT_PUBLIC_USDC_ISSUER || 'GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5'
);

export const RICE = new Asset(
  'RICE',
  process.env.NEXT_PUBLIC_RICE_ISSUER || 'GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5'
);

export const XLM = Asset.native();

export async function fundTestnetAccount(publicKey: string): Promise<void> {
  const res = await fetch(`https://friendbot.stellar.org?addr=${publicKey}`);
  if (!res.ok) throw new Error('Friendbot funding failed');
}

export async function getAccount(publicKey: string) {
  return server.getAccount(publicKey);
}

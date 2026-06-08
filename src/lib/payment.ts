import {
  TransactionBuilder,
  Operation,
  Asset,
  BASE_FEE,
} from '@stellar/stellar-sdk';
import { horizon, NETWORK_PASSPHRASE } from './stellar';

export async function createRiceTrustline(publicKey: string): Promise<string> {
  const asset = new Asset('RICE', process.env.NEXT_PUBLIC_RICE_ISSUER!);
  const account = await horizon.loadAccount(publicKey);

  const tx = new TransactionBuilder(account, {
    fee: BASE_FEE,
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(
      Operation.changeTrust({
        asset,
      })
    )
    .setTimeout(30)
    .build();

  return tx.toXDR();
}

export async function buildRiceTransfer(
  senderPublicKey: string,
  destinationPublicKey: string,
  amount: string
): Promise<string> {
  const asset = new Asset('RICE', process.env.NEXT_PUBLIC_RICE_ISSUER!);

  const account = await horizon.loadAccount(senderPublicKey);

  const tx = new TransactionBuilder(account, {
    fee: BASE_FEE,
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(
      Operation.payment({
        destination: destinationPublicKey,
        asset,
        amount,
      })
    )
    .setTimeout(30)
    .build();

  return tx.toXDR();
}

export async function submitSignedTransaction(signedXdr: string): Promise<string> {
  try {
    const { TransactionBuilder } = await import('@stellar/stellar-sdk');
    const tx = TransactionBuilder.fromXDR(signedXdr, NETWORK_PASSPHRASE);
    const result = await horizon.submitTransaction(tx);
    return result.hash;
  } catch (e: any) {
    console.error('Submission Error:', e);
    const resultCodes = e.response?.data?.extras?.result_codes;
    const errorMsg = resultCodes?.operations?.[0] || resultCodes?.transaction || e.message;
    throw new Error(`Transaction failed: ${errorMsg}`);
  }
}

export async function pollTransaction(hash: string): Promise<string> {
  // Horizon submitTransaction already waits for ledger close, 
  // but we can add a double-check here if needed.
  try {
    await horizon.transactions().transaction(hash).call();
    return 'SUCCESS';
  } catch (e) {
    throw new Error('Transaction confirmation failed');
  }
}

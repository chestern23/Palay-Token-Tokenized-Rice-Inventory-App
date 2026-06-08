# Project Context: Tokenized Rice Inventory

## Tech Stack
- Framework: Next.js 15, TypeScript, Tailwind CSS
- Stellar SDK: @stellar/stellar-sdk v14 (Using `rpc` namespace)
- Network: testnet
- Wallet: Freighter (external connect)

## Core Logic (Idea #157)
- **Asset**: `RICE` (tokenized warehouse receipt)
- **Issuer**: Defined in `.env.local`
- **Flow**: Connect Freighter -> View RICE balance (kgs) -> Transfer RICE tokens (warehouse receipt transfer).

## Stellar Configuration
- Network Passphrase: `Test SDF Network ; September 2015`
- RPC URL: `https://soroban-testnet.stellar.org`
- Horizon URL: `https://horizon-testnet.stellar.org`

## Guidelines
- Always use `rpc` namespace, NOT `SorobanRpc`.
- Freighter v6: `signTransaction` returns an object, use `.signedTxXdr`.
- Always poll for transaction finality (60s).
- Use dynamic imports for `@stellar/freighter-api` to avoid SSR issues.

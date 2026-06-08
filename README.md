# PalayToken

tokenized rice inventory and warehouse receipt transfer on Stellar testnet.

## Problem
Small rice producers, traders, and cooperatives need a better way to track inventory, share ownership, and transfer rice warehouse receipts without relying on manual ledgers.

## How It Works
PalayToken lets a user connect a Stellar wallet via Freighter, fund a testnet account, enable a trustline for the RICE asset, and manage rice inventory balances.

Key flows:
- Connect Freighter wallet
- Fund the account on Stellar testnet using Friendbot
- Enable the RICE asset trustline
- View XLM and rice inventory balances
- Transfer tokenized rice inventory to another Stellar account

The app uses local storage to simulate demo rice deposits for inventory display, while RICE trustline setup and transfer operations are executed with real Stellar testnet transactions.

## How It Uses Stellar
- Stellar testnet for network operations
- `@stellar/stellar-sdk` for Horizon queries and transaction building
- `@stellar/freighter-api` for wallet connection and transaction signing
- Trustline creation for the `RICE` custom asset
- Payment operations to send `RICE` between accounts
- Horizon to confirm transaction status and load balances

## Track
Track 2 — Financial Inclusion & Everyday Payments

## Tech Stack
- Framework: Next.js 16 (App Router)
- UI: React 19 + Tailwind CSS
- Language: TypeScript
- Stellar SDK: `@stellar/stellar-sdk` v15
- Wallet: `@stellar/freighter-api`

## Setup & Run
```bash
git clone [https://github.com/chestern23/Palay-Token-Tokenized-Rice-Inventory-App.git]
cd rice-inventory-app
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Environment variables
Create a `.env.local` file if you want to override defaults:

```env
NEXT_PUBLIC_NETWORK_PASSPHRASE=Test SDF Network ; September 2015
NEXT_PUBLIC_SOROBAN_RPC=https://soroban-testnet.stellar.org
NEXT_PUBLIC_USDC_ISSUER=GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5
NEXT_PUBLIC_RICE_ISSUER=GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5
```

## Network Details
- Network: Stellar testnet
- Horizon URL: `https://horizon-testnet.stellar.org`
- Soroban RPC: `https://soroban-testnet.stellar.org`
- Custom asset: `RICE`
- Default issuer: `GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5`
- Native asset: `XLM`

## Team
- [Chester Dela Cruz] — @[chestern23]

## License
MIT

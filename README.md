# Eco Token – Verified Recycling Rewards MVP

**CS 173 / Group 2 – Chua, Hyeon**

Working prototype source for the professor-refined version of the uploaded proposal.

## What it demonstrates

1. A participant submits a **mock recycling receipt reference**; the claim enters **Pending** (no spendable ECO).
2. Either of **two authorized verifier wallets** checks evidence **off-chain** and approves or rejects the claim **on-chain**.
3. Approval grants **5 non-transferable ECO points**, and the same claim cannot be processed twice.
4. A user with **10 ECO** can redeem one **simulated reward** and loses 10 ECO.
5. Contract logs events; claim status, balances and decisions are independently queryable on-chain.

**Design decisions:** The original proposal (`173 proposal.pdf`) suggested ERC-20, multiple eco-actions, `pendingBalances`, and Eco-Decay. The professor's later refinements explicitly narrow the MVP to recycling, 5 ECO per claim, non-transferable whole-number points, human verification and mock redemption. Therefore **pending is a claim status**, not a spendable token balance, and Eco-Decay is not implemented. The off-chain verifier acts as the *oracle*; the contract does not prove physical recycling took place. Evidence is a synthetic receipt reference only, not stored images. Anti-duplicate receipt IDs demonstrate an additional basic safeguard, but real-world duplicates across independently issued receipts remain possible.

## Requirements
- Node.js 20+ and npm
- MetaMask browser extension
- Hardhat dev dependencies (requires npm internet access)

## 1. Install and run contract tests

```bash
npm install
npm test
```

8 test cases cover approval, rejection, access control, replay, redeem, and edge cases.

## 2. Start local blockchain (terminal A)

```bash
npm run node
```

Hardhat displays development accounts and **test-only private keys**. Never use those accounts for real funds.

## 3. Deploy contract (terminal B)

```bash
npm run deploy:local
```

The script defaults to Hardhat account #1 and #2 as the two verifier wallets, with account #0 as deployer. It creates `web/src/contract.json` with the deployed address, ABI, and chain ID. Run this command **after** the local blockchain starts and **whenever it restarts**.

## 4. Start React browser DApp (terminal C)

```bash
cd web
npm install
npm run dev
```

Open the printed local URL. Configure MetaMask custom network:
- Network name: **Hardhat Local**
- RPC URL: `http://127.0.0.1:8545`
- Chain ID: **31337**
- Currency symbol: **ETH** (development ETH only)

Import **Hardhat test account #3** into MetaMask for participant and **test account #1** for verifier. Use only locally generated test keys. MetaMask can cache account permissions; reconnect after switching accounts. On a remote machine, `127.0.0.1` points to that machine, not the developer's Mac.

## 5. 3-minute live demo

1. Connect participant (#3), submit `REC-001`, then `REC-002` — both display Pending, balance 0.
2. Switch MetaMask to verifier (#1), reconnect, open Verifier tab. Approve both claims.
3. Switch to participant (#3), reconnect/refresh. Balance shows **10 ECO**, both Approved.
4. Press Redeem. Balance becomes **0 ECO**.
5. Show rejection and unauthorized actions through `npm test` (test output is more reliable than causing live revert prompts).

## Public testnet (optional next step)

1. Create `cp .env.example .env`, fill in Sepolia RPC URL, deployer testnet private key, `VERIFIER_1`, `VERIFIER_2`. **Never share a private key.**
2. Fund deployer with **test ETH only**.
3. Run `npm run deploy:sepolia` and use the generated web config.
4. Switch MetaMask to Sepolia, and ensure participants/verifiers have test ETH for gas.

## Ownership split

- **Jiyu (Blockchain):** `contracts/`, `test/`, `scripts/`, deployment and on-chain demo explanation.
- **Chua (Frontend):** `web/`, wallet UX, handling transaction status, demo presentation.
- **Together:** deployment handshake, integration tests, final report, rehearsals.

## Notes and limitations

- This package was authored and static-checked, but dependencies could **not be downloaded in this environment**, so compile/test/browser runtime success is **not yet verified**. Run `npm install && npm test` on your Mac before relying on it for a presentation.
- No real redemption or real-world eco-action validation; receipts are synthetic.
- React UI reads all claims by scanning the contract. This is fine for a tiny MVP, but not scalable.
- Human validators and administrators are trusted; permission checks do not make the physical evidence independently verifiable.
- No token transfer and no Eco-Decay in professor-refined MVP.

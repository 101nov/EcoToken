# 🌱 Eco Token — Verified Recycling Rewards DApp

**CS 173 Blockchain | Group 2 — Chua, Hyeon**

Eco Token is a blockchain-based decentralized application (DApp) that rewards participants for **verified recycling activities**. Participants submit simulated recycling receipts, authorized human verifiers approve or reject claims, and an Ethereum smart contract manages **non-transferable ECO points** and **mock reward redemption**.

**Stack:** Solidity · Hardhat · React · Vite · Ethers.js · MetaMask · Ethereum Sepolia

## 🔗 Project Links

- **Repository:** [101nov/EcoToken](https://github.com/101nov/EcoToken)
- **Network:** Ethereum Sepolia Testnet (`11155111`)
- **Contract:** [`0x31AB9aaaBfaeFCDAB0aCDbF23559b0BF5a46fD27`](https://sepolia.etherscan.io/address/0x31AB9aaaBfaeFCDAB0aCDbF23559b0BF5a46fD27)
- **Automated tests:** **8 passing** ✅

## 📌 1. Project Overview

The workflow is **Submit → Verify → Earn → Redeem**:

1. A participant submits a synthetic recycling receipt reference. The claim enters **Pending** status, with no spendable ECO awarded yet.
2. One of **two authorized verifier wallets** assesses the evidence **off-chain** and approves or rejects the claim **on-chain**.
3. Approval credits **5 ECO points** to the participant. A finalized claim cannot be processed a second time.
4. Once the participant has **10 ECO**, they can redeem a **simulated reward**, deducting **10 ECO** from their on-chain balance.

```text
Participant submits receipt
          |
          v
       Pending
          |
          v
  Authorized verifier
      /          \
     v            v
  Rejected      Approved
                   |
                   v
                +5 ECO
                   |
                   v
      Redeem mock reward (10 ECO)
                   |
                   v
                -10 ECO
```

> **Scope:** The original proposal considered ERC-20 tokens, multiple eco-actions, `pendingBalances`, and Eco-Decay. Following the professor's refined MVP scope, this implementation focuses on **recycling only**, **whole-number non-transferable points**, **human verification**, and **mock redemption**. **Pending** is a *claim status*, not a token balance. Eco-Decay is not implemented.

## 🎯 2. Objectives

- Demonstrate a functioning blockchain-based recycling rewards prototype.
- Record claim decisions and reward balances transparently on-chain.
- Enforce verifier permissions and prevent duplicate claim processing.
- Award points only after approval and enforce a 10-ECO redemption cost.
- Explain the boundary between **human/off-chain evidence checks** and **on-chain enforcement**.

## 💻 3. Technology Stack

| Category | Technology |
| --- | --- |
| Blockchain | Ethereum |
| Smart contract | Solidity |
| Development and tests | Hardhat |
| Frontend | React + Vite |
| Wallet | MetaMask |
| Contract interaction | Ethers.js |
| Local chain | Hardhat Network (chain ID `31337`) |
| Public testnet | Ethereum Sepolia (chain ID `11155111`) |
| Version control | Git + GitHub |

## ⚙️ 4. Core Features

| Feature | Behavior |
| --- | --- |
| Submit recycling claim | Record a synthetic receipt reference with **Pending** status |
| Human verification | Authorized verifier approves or rejects a pending claim |
| ECO reward | Approved claim credits **5 ECO** to its participant |
| Access control | Unauthorized addresses cannot make verification decisions |
| Duplicate protection | Finalized claims cannot be decided again; receipt reuse is restricted |
| ECO balances | On-chain, whole-number, **non-transferable** points |
| Mock redemption | Spend **10 ECO** to record a simulated reward redemption |
| Events | Relevant operations emit on-chain event logs |

**Mock redemption does not deliver a physical product, coupon, or real money.** The **10 ECO** displayed in the interface is the **cost per redemption**, not the total points redeemed historically.

## 🏗️ 5. Architecture

```text
+------------------------------+
| React + Vite browser DApp     |
| Participant / Verifier views |
+---------------+--------------+
                |
                v
+------------------------------+
| MetaMask                     |
| Wallet connection + signing  |
+---------------+--------------+
                |
                v
+------------------------------+
| Ethereum (Local / Sepolia)    |
+---------------+--------------+
                |
                v
+------------------------------+
| EcoToken.sol                  |
| Claims / Permissions          |
| Approve / Reject              |
| ECO balances / Redemption     |
| Events                        |
+------------------------------+
```

The **human verifier acts as an off-chain oracle**: they assess a synthetic receipt and submit their decision through a blockchain transaction. The smart contract **does not independently prove that physical recycling occurred**.

## 📁 6. Repository Structure

```text
eco-token-mvp/
├── contracts/
│   └── EcoToken.sol
├── scripts/
│   └── deploy.js
├── test/
│   └── EcoToken.test.js
├── demo-evidence/
│   └── receipts.csv
├── web/
│   ├── src/
│   │   ├── main.jsx
│   │   ├── style.css
│   │   └── contract.json
│   ├── index.html
│   └── package.json
├── hardhat.config.js
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
└── README.md
```

## 🚀 7. Install and Run Locally

**Requirements:** Node.js 20+, npm, and the MetaMask browser extension.

### 7.1 Clone and install

```bash
git clone https://github.com/101nov/EcoToken.git
cd EcoToken
npm install
```

### 7.2 Compile and run automated tests

```bash
npm run compile
npm test
```

**Verified test result: 8 passing ✅**

### 7.3 Start the local blockchain — Terminal A

```bash
npm run node
```

Configure MetaMask with these local network settings:

| Setting | Value |
| --- | --- |
| Name | Hardhat Local |
| RPC URL | `http://127.0.0.1:8545` |
| Chain ID | `31337` |
| Currency | ETH (local test ETH only) |

### 7.4 Deploy — Terminal B

```bash
npm run deploy:local
```

By default, **Hardhat account #0** deploys, while **accounts #1 and #2** are authorized verifier wallets. The script updates `web/src/contract.json` with the deployed contract's address, ABI, and chain ID.

**Redeploy after restarting the local Hardhat node.** A restarted local node resets the blockchain state.

### 7.5 Start the frontend — Terminal C

```bash
cd web
npm install
npm run dev
```

Open the URL printed by Vite (typically `http://localhost:5173`). Connect MetaMask and switch accounts as needed. For a participant demo, use a **different** locally generated test account from the verifier wallets (for example, account #3).

> Hardhat's default development private keys are publicly known. Use them **only** for local testing, never for real funds or public testnet deployments.

## 🌐 8. Sepolia Testnet Deployment

The smart contract was deployed on **December 10, 2026** to the public Ethereum Sepolia testnet.

| Item | Value |
| --- | --- |
| Network | Ethereum Sepolia |
| Chain ID | `11155111` |
| Contract address | `0x31AB9aaaBfaeFCDAB0aCDbF23559b0BF5a46fD27` |
| Deployment transaction | **Success** (verified on Sepolia Etherscan) |
| Sepolia end-to-end demo | **Passed** |

**[View Eco Token on Sepolia Etherscan](https://sepolia.etherscan.io/address/0x31AB9aaaBfaeFCDAB0aCDbF23559b0BF5a46fD27)**

### 8.1 Configure deployment credentials

Create `.env` in the repository root from the example:

```bash
cp .env.example .env
```

Fill it in locally (the values below are placeholders):

```dotenv
SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
DEPLOYER_PRIVATE_KEY=YOUR_DEDICATED_TESTNET_PRIVATE_KEY
VERIFIER_1=YOUR_FIRST_VERIFIER_PUBLIC_ADDRESS
VERIFIER_2=YOUR_SECOND_VERIFIER_PUBLIC_ADDRESS
```

**Never commit `.env`, private keys, or recovery phrases.** Use a dedicated testnet wallet, not the publicly known Hardhat development keys. All transaction-sending accounts need **Sepolia test ETH** for gas.

### 8.2 Deploy a new instance (only when needed)

```bash
npm run deploy:sepolia
```

This creates **another contract instance** and updates `web/src/contract.json`. **Do not redeploy** if you only want to interact with the existing deployed contract.

### 8.3 Connect the frontend to Sepolia

From the `web` directory:

```bash
npm run dev
```

Select **Sepolia** in MetaMask and confirm that the UI shows:

```text
Network chain ID: 11155111
```

The current `web/src/contract.json` must refer to the intended Sepolia contract address. If a local deployment overwrote that file, restore the Sepolia configuration before this demo.

## 🧪 9. Testing and Validation

### 9.1 Automated contract tests

Executed with:

```bash
npm test
```

**Result: 8 passing ✅**

| Scenario | Result |
| --- | --- |
| Claim submission and approval reward | ✅ Passed |
| Authorized verifier decisions | ✅ Passed |
| Unauthorized verifier rejected | ✅ Passed |
| Duplicate receipt submission prevented | ✅ Passed |
| Redemption with insufficient balance rejected | ✅ Passed |
| Redemption after two approvals | ✅ Passed |
| Invalid claim handling | ✅ Passed |
| Verifier permission restrictions | ✅ Passed |

### 9.2 Manual integration and Sepolia tests

| Scenario | Result |
| --- | --- |
| MetaMask connection | ✅ Passed |
| Submit `SEP-001` → Pending | ✅ Passed |
| Verifier approves `SEP-001` → +5 ECO | ✅ Passed |
| Submit and approve `SEP-002` → 10 ECO total | ✅ Passed |
| Redeem simulated reward → 0 ECO remaining | ✅ Passed |
| Sepolia contract deployment | ✅ Success |

```text
SEP-001 submitted  -> Pending -> Approved -> +5 ECO
SEP-002 submitted  -> Pending -> Approved -> +5 ECO
                                            -------
                                            10 ECO
Redeem mock reward ------------------------> 0 ECO
```

The **automated test results** and the **successful Sepolia workflow** are separate validation steps. The on-chain demo shows real testnet transactions; the receipts and redeemed reward remain simulated.

## 👥 10. Team Responsibilities

| Team member | Area | Responsibilities |
| --- | --- | --- |
| **Jiyu Hyeon** | Blockchain | Solidity contract, tests, Hardhat, local/Sepolia deployment, on-chain demo |
| **Chua** | Frontend | React UI, participant/verifier views, MetaMask and transaction interaction |
| **Both** | Integration | End-to-end testing, documentation, final presentation |

## ⚠️ 11. Limitations

- **Human trust:** Verifiers are authorized, but the blockchain cannot independently confirm that recycling physically occurred.
- **Synthetic evidence:** Demonstration uses mock receipt references rather than real recycling-facility integration.
- **Mock redemption:** The contract deducts ECO points but does not issue real products or coupons.
- **Limited decentralization:** Two authorized verifiers are supported, but there is no decentralized verifier consensus.
- **Scalability:** The frontend reads claims directly from the contract; larger deployments may need indexed event queries.
- **Non-transferable rewards:** ECO points cannot be traded or transferred between users.
- **No Eco-Decay:** The proposed inactivity-based decay mechanism was excluded from this MVP.

## 🔮 12. Future Improvements

- Integrate real recycling collection and proof-of-recycling workflows.
- Support additional environmental activities and evidence types.
- Add stronger fraud detection and receipt authenticity checks.
- Explore independent verification organizations and improved governance.
- Add real redemption partners and reward fulfillment.
- Index contract events for efficient claim browsing.
- Revisit the optional **Eco-Decay** feature.

## 📚 13. References

- [Solidity](https://docs.soliditylang.org/)
- [Hardhat](https://hardhat.org/docs)
- [Ethereum documentation](https://ethereum.org/en/developers/docs/)
- [MetaMask documentation](https://docs.metamask.io/)
- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Sepolia Etherscan](https://sepolia.etherscan.io/)

---

**Project:** Eco Token – Verified Recycling Rewards DApp  
**Course:** CS 173 – Blockchain  
**Group:** Group 2 (Chua, Hyeon)  
**Academic year:** 2026–2027  
**Institution:** University of the Philippines Diliman

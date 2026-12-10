🌱 Eco Token – Verified Recycling Rewards DApp

CS 173 Blockchain

A blockchain-based decentralized application (DApp) that rewards users for verified recycling activities.

Eco Token demonstrates how human verification, smart contracts, and blockchain technology can work together to create a transparent and tamper-resistant recycling reward system.

The project is implemented using Solidity, Hardhat, React, and MetaMask and deployed on the Ethereum Sepolia Testnet.

🔗 Project Links

* GitHub Repository: https://github.com/101nov/EcoToken
* Blockchain Network: Ethereum Sepolia Testnet
* Smart Contract Address: 0x31AB9aaaBfaeFCDAB0aCDbF23559b0BF5a46fD27
* Sepolia Etherscan: https://sepolia.etherscan.io/address/0x31AB9aaaBfaeFCDAB0aCDbF23559b0BF5a46fD27

⸻

📌 1. Project Overview

Eco Token is a decentralized recycling reward application.

Participants submit recycling claims using simulated receipt references. Authorized verifiers review the submitted evidence and approve or reject claims.

Once a claim is approved, the smart contract automatically credits 5 ECO points to the participant.

Participants can accumulate ECO points and redeem a simulated reward for 10 ECO points.

All claim decisions, reward balances, and redemption operations are managed through a blockchain smart contract.

Main Workflow

Participant
    |
    v
Submit Recycling Claim
    |
    v
Pending Verification
    |
    v
Authorized Verifier
    |
    +------ Reject ------> Rejected
    |
    v
Approve Claim
    |
    v
Smart Contract
    |
    v
+5 ECO Points
    |
    v
Participant Balance
    |
    v
Redeem Mock Reward (10 ECO)
    |
    v
-10 ECO Points

⸻

🎯 2. Project Objectives

The objectives of Eco Token are to:

1. Develop a blockchain-based recycling reward prototype.
2. Implement human verification of recycling claims.
3. Use smart contracts to manage reward distribution.
4. Prevent unauthorized verification and duplicate claim processing.
5. Maintain transparent and verifiable reward records on-chain.
6. Demonstrate a simulated reward redemption system.

⸻

💻 3. Technology Stack

Category	Technology
Blockchain	Ethereum
Smart Contract	Solidity
Development Framework	Hardhat
Frontend	React + Vite
Wallet Integration	MetaMask
Blockchain Interaction	Ethers.js
Local Blockchain	Hardhat Network
Public Testnet	Ethereum Sepolia
Version Control	Git & GitHub

⸻

⚙️ 4. Core Features

4.1 Recycling Claim Submission

Participants submit recycling claims using simulated receipt references.

Each submitted claim initially receives the status:

Pending

Participants do not receive spendable ECO points until their claims are approved.

4.2 Human Verification

The system supports two authorized verifier wallets.

Verifiers can:

* View pending recycling claims.
* Review simulated receipt references.
* Approve claims.
* Reject claims.

Only authorized verifier addresses can execute verification operations.

The verification decision is made off-chain by a human verifier and recorded on-chain through a smart contract transaction.

4.3 ECO Reward Distribution

Each approved recycling claim rewards the participant with:

5 ECO Points

ECO points are:

* Stored on-chain.
* Non-transferable.
* Represented as whole-number reward points.
* Automatically credited after approval.

4.4 Duplicate Processing Prevention

The smart contract prevents:

* Unauthorized claim approval.
* Repeated processing of finalized claims.
* Reuse of the same receipt reference.
* Invalid claim processing.

These restrictions help maintain consistency in reward distribution.

4.5 Mock Reward Redemption

Participants can redeem a simulated reward for:

10 ECO Points

When a redemption succeeds:

1. The smart contract checks the participant’s ECO balance.
2. It deducts 10 ECO points.
3. It records the redemption operation on-chain.
4. The participant’s balance is updated.

No physical product or real-world reward is distributed.

The mock redemption demonstrates how blockchain-based reward points can be spent according to predefined smart contract rules.

4.6 Blockchain Event Logging

The smart contract emits events for important operations, allowing blockchain transactions and changes to be inspected through blockchain explorers.

⸻

🏗️ 5. System Architecture

+---------------------------+
|       React Frontend      |
|   Participant / Verifier  |
+---------------------------+
              |
              v
+---------------------------+
|         MetaMask          |
|    Wallet Connection      |
|   Transaction Signing     |
+---------------------------+
              |
              v
+---------------------------+
|    Ethereum Blockchain    |
|  Hardhat Local / Sepolia  |
+---------------------------+
              |
              v
+---------------------------+
|    EcoToken.sol Contract  |
|                           |
| - Claim Management        |
| - Verifier Authorization  |
| - Approval / Rejection    |
| - ECO Balance Management  |
| - Reward Redemption       |
| - Event Logging           |
+---------------------------+

On-chain Components

The smart contract manages:

* Recycling claims and their status.
* Authorized verifier permissions.
* Approval and rejection decisions.
* ECO balances.
* Reward redemptions.
* Blockchain events.

Off-chain Components

The React application provides:

* Wallet connection.
* Recycling claim submission.
* Claim status display.
* Verifier dashboard.
* ECO balance display.
* Reward redemption interface.

Human verifiers evaluate the simulated evidence off-chain and submit their decisions through on-chain transactions.

⸻

📁 6. Project Structure

eco-token-mvp/
│
├── contracts/
│   └── EcoToken.sol
│
├── scripts/
│   └── deploy.js
│
├── test/
│   └── EcoToken.test.js
│
├── web/
│   ├── src/
│   │   ├── main.jsx
│   │   ├── style.css
│   │   └── contract.json
│   ├── index.html
│   └── package.json
│
├── demo-evidence/
│   └── receipts.csv
│
├── hardhat.config.js
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
└── README.md

⸻

🚀 7. Installation and Local Development

Prerequisites

Before running the project, install:

* Node.js 20+
* npm
* MetaMask browser extension

Step 1. Clone the Repository

git clone https://github.com/101nov/EcoToken.git
cd EcoToken

Step 2. Install Dependencies

npm install

Step 3. Compile Smart Contracts

npm run compile

Step 4. Run Automated Tests

npm test

Test Result: 8 Passing ✅

All eight automated smart contract tests passed successfully.

Step 5. Start the Local Blockchain

Open a new terminal:

npm run node

This starts a local Hardhat blockchain.

Default network configuration:

Parameter	Value
Network Name	Hardhat Local
RPC URL	http://127.0.0.1:8545
Chain ID	31337
Currency	ETH (Local Test ETH)

Note: Hardhat development accounts use publicly known test private keys. Never use these accounts to store real assets.

Step 6. Deploy Smart Contract Locally

Open another terminal:

npm run deploy:local

The deployment script:

* Deploys the EcoToken smart contract.
* Configures authorized verifier addresses.
* Updates web/src/contract.json with contract information.

By default:

* Hardhat Account #0 acts as the deployer.
* Hardhat Account #1 acts as Verifier 1.
* Hardhat Account #2 acts as Verifier 2.

The local blockchain must be running before deployment.

Step 7. Start the Frontend

Open another terminal:

cd web
npm install
npm run dev

Open the local URL displayed in the terminal.

For example:

http://localhost:5173

Step 8. Connect MetaMask

Configure MetaMask to use the Hardhat Local network.

Import the appropriate Hardhat development accounts for testing.

The application supports separate participant and verifier views.

⸻

🌐 8. Ethereum Sepolia Testnet Deployment

Eco Token was successfully deployed to the Ethereum Sepolia public testnet.

Unlike the local Hardhat network, Sepolia allows transactions to be recorded on a publicly accessible blockchain.

Deployment Information

Parameter	Value
Blockchain	Ethereum
Network	Sepolia Testnet
Chain ID	11155111
Smart Contract	EcoToken
Contract Address	0x31AB9aaaBfaeFCDAB0aCDbF23559b0BF5a46fD27
Deployment Date	December 10, 2026
Deployment Status	✅ Successful
Functional Testing	✅ Completed

🔗 Verify Deployment

The deployed smart contract can be viewed on Sepolia Etherscan:

https://sepolia.etherscan.io/address/0x31AB9aaaBfaeFCDAB0aCDbF23559b0BF5a46fD27

The public testnet records contract creation and subsequent transactions.

Smart Contract Deployment

Create a .env file in the project root directory:

cp .env.example .env

Configure the following environment variables:

SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
DEPLOYER_PRIVATE_KEY=YOUR_TESTNET_PRIVATE_KEY
VERIFIER_1=YOUR_FIRST_VERIFIER_ADDRESS
VERIFIER_2=YOUR_SECOND_VERIFIER_ADDRESS

Security Notice:

Never commit .env, private keys, or wallet recovery phrases to GitHub.

Use a dedicated testnet wallet with test ETH only.

Deploy to Sepolia

Run:

npm run deploy:sepolia

The deployment script updates the frontend contract configuration with the deployed address, ABI, and chain ID.

Note: Running this deployment command again creates a new smart contract deployment. It is not required to interact with the existing deployment.

Running the DApp on Sepolia

Start the frontend:

cd web
npm run dev

Connect MetaMask to the Sepolia network.

Ensure the application displays:

Network chain ID: 11155111

Participants and verifiers must have Sepolia test ETH to pay transaction gas fees.

⸻

🧪 9. Testing and Validation

Eco Token was tested using:

1. Hardhat local blockchain.
2. Automated smart contract tests.
3. React and MetaMask integration.
4. Ethereum Sepolia public testnet.

Automated Smart Contract Testing

Command:

npm test

Result: 8 Passing ✅

All eight automated tests passed successfully.

The test suite covers:

Test Case	Result
Claim submission and reward approval	✅ Passed
Authorized verifier decisions	✅ Passed
Unauthorized verification prevention	✅ Passed
Duplicate receipt prevention	✅ Passed
Insufficient balance redemption prevention	✅ Passed
Successful reward redemption	✅ Passed
Invalid claim handling	✅ Passed
Verifier permission restrictions	✅ Passed

These tests verify the core smart contract logic and important failure scenarios.

Local Blockchain Integration Testing

The DApp was tested using Hardhat Local Network and MetaMask.

Test Scenario	Result
MetaMask wallet connection	✅ Passed
Recycling claim submission	✅ Passed
Pending claim status	✅ Passed
Authorized verifier approval	✅ Passed
ECO reward distribution	✅ Passed
Reward redemption	✅ Passed
Balance update after redemption	✅ Passed

Sepolia Public Testnet Testing

The complete reward workflow was also tested on Ethereum Sepolia.

Test Scenario	Expected Result	Status
Smart contract deployment	Successful deployment	✅ Passed
Wallet connection	Connected to Sepolia	✅ Passed
Recycling claim submission	Pending status	✅ Passed
Authorized claim approval	Approved status	✅ Passed
ECO reward distribution	+5 ECO	✅ Passed
Multiple approvals	10 ECO accumulated	✅ Passed
Mock reward redemption	10 ECO deducted	✅ Passed
Final balance update	0 ECO	✅ Passed

Example Sepolia Test Workflow

Participant submits SEP-001
          |
          v
       Pending
          |
          v
Verifier approves SEP-001
          |
          v
      Approved
          |
          v
      Balance: 5 ECO
          |
          v
Participant submits SEP-002
          |
          v
Verifier approves SEP-002
          |
          v
      Balance: 10 ECO
          |
          v
   Redeem Mock Reward
          |
          v
      Balance: 0 ECO

The successful workflow demonstrates that ECO points are credited after authorization and deducted when a simulated reward is redeemed.

Test Summary

Testing Environment	Status
Hardhat Automated Tests	✅ 8 Passing
Hardhat Local Integration	✅ Passed
MetaMask Integration	✅ Passed
Sepolia Deployment	✅ Successful
Sepolia End-to-End Workflow	✅ Passed

⸻

👥 10. Team Responsibilities

Jiyu Hyeon – Blockchain Development

Responsibilities:

* Solidity smart contract development.
* Recycling claim management.
* Verifier authorization logic.
* ECO point distribution.
* Reward redemption logic.
* Smart contract testing.
* Hardhat configuration.
* Local and Sepolia deployment.

Chua – Frontend Development

Responsibilities:

* React frontend development.
* Participant dashboard.
* Verifier dashboard.
* MetaMask wallet integration.
* Smart contract interaction.
* Transaction feedback and UI functionality.

Collaborative Responsibilities

* System architecture and integration.
* End-to-end testing.
* Project documentation.
* Final presentation and demonstration.

⸻

⚠️ 11. Limitations

Human Verification

The system relies on authorized human verifiers to determine whether recycling evidence is valid.

Although verification decisions are recorded on-chain, the smart contract cannot independently determine whether physical recycling actually occurred.

Simulated Evidence

The MVP uses synthetic receipt references instead of integrating with real recycling facilities.

Mock Redemption

The redemption system demonstrates point deduction and blockchain recording.

No physical products, coupons, or monetary rewards are issued.

Centralized Verification Permissions

Two authorized verifier wallets are supported, but verification authority is restricted to approved addresses.

The prototype does not implement a decentralized consensus mechanism among verifiers.

Scalability

The frontend retrieves claim information directly from the smart contract.

This approach is suitable for a small MVP but may require indexing or a dedicated data service for larger deployments.

Non-transferable Points

ECO points cannot be transferred between participants.

The MVP focuses on verified reward distribution rather than cryptocurrency trading.

⸻

🔮 12. Future Improvements

Possible future enhancements include:

* Supporting additional eco-friendly activities.
* Integrating real recycling facilities.
* Adding stronger receipt verification mechanisms.
* Supporting multiple independent verification organizations.
* Improving fraud detection.
* Implementing a decentralized validator model.
* Providing real reward redemption options.
* Improving claim indexing and scalability.
* Exploring the proposed Eco-Decay mechanism.

Eco-Decay

The original proposal included an Eco-Decay mechanism intended to encourage active participation.

Under the professor-refined MVP scope, this feature was excluded from the required implementation and remains a possible future enhancement.

⸻

📚 13. References

* Solidity Documentation
* Hardhat Documentation
* Ethereum Documentation
* Sepolia Etherscan
* MetaMask Documentation
* React Documentation
* Vite Documentation

⸻

📄 14. Project Information

Project: Eco Token – Verified Recycling Rewards DApp
Course: CS 173 – Blockchain
Academic Year: 2026–2027
Institution: University of the Philippines Diliman
Repository: https://github.com/101nov/EcoToken
Deployment: Ethereum Sepolia Testnet
Automated Tests: 8 Passing ✅

⸻

Eco Token demonstrates how blockchain-based reward management can combine transparent on-chain records with human verification of real-world activities.
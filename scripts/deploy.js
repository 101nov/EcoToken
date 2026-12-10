const hre = require('hardhat');
const fs = require('fs');
const path = require('path');

async function main() {
  const signers = await hre.ethers.getSigners();
  const verifier1 = process.env.VERIFIER_1 || signers[1]?.address;
  const verifier2 = process.env.VERIFIER_2 || signers[2]?.address;
  if (!verifier1 || !verifier2) throw new Error('Set VERIFIER_1 and VERIFIER_2 addresses in .env');
  const contract = await hre.ethers.deployContract('EcoToken', [verifier1, verifier2]);
  await contract.waitForDeployment();
  const address = await contract.getAddress();
  const network = await hre.ethers.provider.getNetwork();
  const artifact = await hre.artifacts.readArtifact('EcoToken');
  const config = { address, chainId: Number(network.chainId), abi: artifact.abi };
  const output = path.join(__dirname, '..', 'web', 'src', 'contract.json');
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, JSON.stringify(config, null, 2));
  console.log('EcoToken deployed:', address);
  console.log('Verifier #1:', verifier1);
  console.log('Verifier #2:', verifier2);
  console.log('Web config updated:', output);
}
main().catch(e => { console.error(e); process.exitCode = 1; });

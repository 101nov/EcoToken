const { expect } = require('chai');
const { ethers } = require('hardhat');

describe('EcoToken recycling reward MVP', function () {
  let contract, owner, v1, v2, alice, bob;
  beforeEach(async function () {
    [owner, v1, v2, alice, bob] = await ethers.getSigners();
    contract = await ethers.deployContract('EcoToken', [v1.address, v2.address]);
    await contract.waitForDeployment();
  });

  it('starts pending and awards 5 ECO only after verification', async function () {
    await expect(contract.connect(alice).submitClaim('REC-001')).to.emit(contract, 'ClaimSubmitted');
    expect((await contract.getClaim(1)).status).to.equal(0n);
    expect(await contract.balances(alice.address)).to.equal(0n);
    await expect(contract.connect(v1).approveClaim(1)).to.emit(contract, 'ECOAwarded');
    expect((await contract.getClaim(1)).status).to.equal(1n);
    expect(await contract.balances(alice.address)).to.equal(5n);
  });

  it('both authorized verifiers can decide, only one decision per claim', async function () {
    await contract.connect(alice).submitClaim('REC-A');
    await contract.connect(v2).rejectClaim(1);
    expect((await contract.getClaim(1)).status).to.equal(2n);
    await expect(contract.connect(v1).approveClaim(1)).to.be.revertedWith('Claim already decided');
    expect(await contract.balances(alice.address)).to.equal(0n);
  });

  it('does not allow untrusted users to approve or reject', async function () {
    await contract.connect(alice).submitClaim('REC-B');
    await expect(contract.connect(bob).approveClaim(1)).to.be.revertedWith('Verifier only');
    await expect(contract.connect(bob).rejectClaim(1)).to.be.revertedWith('Verifier only');
  });

  it('rejects reusing the same receipt', async function () {
    await contract.connect(alice).submitClaim('REC-C');
    await expect(contract.connect(bob).submitClaim('REC-C')).to.be.revertedWith('Receipt already submitted');
  });

  it('does not allow redemption without 10 ECO', async function () {
    await expect(contract.connect(alice).redeemReward()).to.be.revertedWith('Insufficient ECO');
    await contract.connect(alice).submitClaim('REC-D');
    await contract.connect(v1).approveClaim(1);
    await expect(contract.connect(alice).redeemReward()).to.be.revertedWith('Insufficient ECO');
  });

  it('can redeem once after two approvals, reducing balance to zero', async function () {
    await contract.connect(alice).submitClaim('REC-E');
    await contract.connect(alice).submitClaim('REC-F');
    await contract.connect(v1).approveClaim(1);
    await contract.connect(v2).approveClaim(2);
    expect(await contract.balances(alice.address)).to.equal(10n);
    await expect(contract.connect(alice).redeemReward()).to.emit(contract, 'RewardRedeemed');
    expect(await contract.balances(alice.address)).to.equal(0n);
    expect(await contract.redemptionCount()).to.equal(1n);
    await expect(contract.connect(alice).redeemReward()).to.be.revertedWith('Insufficient ECO');
  });

  it('rejects nonexistent claims and empty evidence references', async function () {
    await expect(contract.connect(alice).submitClaim('')).to.be.revertedWith('Receipt required');
    await expect(contract.connect(v1).approveClaim(42)).to.be.revertedWith('Claim not found');
  });

  it('restricts verifier permissions to owner', async function () {
    await expect(contract.connect(bob).setVerifier(bob.address, true)).to.be.revertedWith('Owner only');
    await contract.connect(owner).setVerifier(bob.address, true);
    expect(await contract.verifiers(bob.address)).to.be.true;
  });
});

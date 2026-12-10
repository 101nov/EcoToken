// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title EcoToken
 * @notice Non-transferable on-chain ECO points for verified recycling claims.
 * @dev Human verification is an off-chain oracle. ONLY the decision is recorded on-chain.
 *      The proposed ERC-20/eco-decay are intentionally omitted in professor-refined MVP.
 */
contract EcoToken {
    uint256 public constant REWARD_PER_CLAIM = 5;
    uint256 public constant REDEMPTION_COST = 10;

    enum Status { Pending, Approved, Rejected }

    struct Claim {
        address participant;
        string receiptReference;
        Status status;
        address decidedBy;
    }

    address public immutable owner;
    uint256 public claimCount;
    uint256 public redemptionCount;
    mapping(address => bool) public verifiers;
    mapping(address => uint256) public balances;
    mapping(uint256 => Claim) private claims;
    mapping(bytes32 => bool) public usedReceiptHashes;

    event ClaimSubmitted(uint256 indexed claimId, address indexed participant, string receiptReference);
    event ClaimDecided(uint256 indexed claimId, address indexed verifier, bool approved);
    event ECOAwarded(address indexed participant, uint256 amount, uint256 indexed claimId);
    event RewardRedeemed(uint256 indexed redemptionId, address indexed participant, uint256 cost);
    event VerifierUpdated(address indexed verifier, bool authorized);

    modifier onlyOwner() {
        require(msg.sender == owner, 'Owner only');
        _;
    }

    modifier onlyVerifier() {
        require(verifiers[msg.sender], 'Verifier only');
        _;
    }

    constructor(address verifier1, address verifier2) {
        require(verifier1 != address(0) && verifier2 != address(0), 'Zero verifier');
        require(verifier1 != verifier2, 'Verifier addresses must differ');
        owner = msg.sender;
        verifiers[verifier1] = true;
        verifiers[verifier2] = true;
        emit VerifierUpdated(verifier1, true);
        emit VerifierUpdated(verifier2, true);
    }

    function setVerifier(address verifier, bool authorized) external onlyOwner {
        require(verifier != address(0), 'Zero verifier');
        verifiers[verifier] = authorized;
        emit VerifierUpdated(verifier, authorized);
    }

    function submitClaim(string calldata receiptReference) external returns (uint256 claimId) {
        require(bytes(receiptReference).length != 0, 'Receipt required');
        bytes32 receiptHash = keccak256(bytes(receiptReference));
        require(!usedReceiptHashes[receiptHash], 'Receipt already submitted');
        usedReceiptHashes[receiptHash] = true;

        claimId = ++claimCount;
        claims[claimId] = Claim({
            participant: msg.sender,
            receiptReference: receiptReference,
            status: Status.Pending,
            decidedBy: address(0)
        });
        emit ClaimSubmitted(claimId, msg.sender, receiptReference);
    }

    function getClaim(uint256 claimId) external view returns (Claim memory) {
        require(claimId > 0 && claimId <= claimCount, 'Claim not found');
        return claims[claimId];
    }

    function approveClaim(uint256 claimId) external onlyVerifier {
        Claim storage c = _pendingClaim(claimId);
        c.status = Status.Approved;
        c.decidedBy = msg.sender;
        balances[c.participant] += REWARD_PER_CLAIM;
        emit ClaimDecided(claimId, msg.sender, true);
        emit ECOAwarded(c.participant, REWARD_PER_CLAIM, claimId);
    }

    function rejectClaim(uint256 claimId) external onlyVerifier {
        Claim storage c = _pendingClaim(claimId);
        c.status = Status.Rejected;
        c.decidedBy = msg.sender;
        emit ClaimDecided(claimId, msg.sender, false);
    }

    function redeemReward() external returns (uint256 redemptionId) {
        require(balances[msg.sender] >= REDEMPTION_COST, 'Insufficient ECO');
        balances[msg.sender] -= REDEMPTION_COST;
        redemptionId = ++redemptionCount;
        emit RewardRedeemed(redemptionId, msg.sender, REDEMPTION_COST);
    }

    function _pendingClaim(uint256 claimId) private view returns (Claim storage c) {
        require(claimId > 0 && claimId <= claimCount, 'Claim not found');
        c = claims[claimId];
        require(c.status == Status.Pending, 'Claim already decided');
    }
}

const crypto = require('crypto');
const { ethers } = require('ethers');

const BLOCKCHAIN_MODE = process.env.BLOCKCHAIN_MODE || 'sandbox';
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;
const PRIVATE_KEY = process.env.PRIVATE_KEY || '0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80'; // Hardhat default key

// ABI for CertificateRegistry contract
const CONTRACT_ABI = [
    "function anchorCertificate(string refId, bytes32 certHash) public",
    "function verifyCertificate(string refId, bytes32 certHash) public view returns (bool)",
    "function getCertificate(string refId) public view returns (bytes32, uint256, bool)"
];

/**
 * BlockchainService - Handles certificate anchoring and verification
 * Supports both sandbox (mock) and testnet (real blockchain) modes
 */
class BlockchainService {
    constructor() {
        this.mode = BLOCKCHAIN_MODE;
        this.provider = null;
        this.contract = null;
        this.initialized = false;

        console.log(`🔗 Blockchain Service initialized in ${this.mode.toUpperCase()} mode`);

        if (this.mode === 'testnet' && CONTRACT_ADDRESS) {
            this.initializeBlockchain();
        }
    }

    /**
     * Initialize blockchain connection (testnet mode only)
     */
    initializeBlockchain() {
        try {
            this.provider = new ethers.providers.JsonRpcProvider('http://localhost:8545');
            const wallet = new ethers.Wallet(PRIVATE_KEY, this.provider);
            this.contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, wallet);
            this.initialized = true;
            console.log('✅ Blockchain connection established');
            console.log(`📍 Contract address: ${CONTRACT_ADDRESS}`);
        } catch (error) {
            console.error('❌ Blockchain initialization failed:', error.message);
            console.log('⚠️  Falling back to sandbox mode');
            this.mode = 'sandbox';
            this.initialized = false;
        }
    }

    /**
     * Generate SHA-256 hash of certificate data
     * @param {Object} certificateData - Certificate object to hash
     * @returns {string} Hex string of hash
     */
    generateHash(certificateData) {
        // Create a clean copy without blockchain field to avoid circular hashing
        const { blockchain, ...dataToHash } = certificateData;
        const dataString = JSON.stringify(dataToHash, Object.keys(dataToHash).sort());
        return crypto.createHash('sha256').update(dataString).digest('hex');
    }

    /**
     * Anchor certificate to blockchain
     * @param {string} refId - Certificate reference ID
     * @param {Object} certificateData - Certificate data to anchor
     * @returns {Promise<Object>} Blockchain anchoring result
     */
    async anchorCertificate(refId, certificateData) {
        const certHash = this.generateHash(certificateData);

        // Sandbox mode - simulate blockchain
        if (this.mode === 'sandbox') {
            console.log(`📦 [SANDBOX] Anchoring certificate ${refId}`);
            return {
                network: 'Hardhat Local (Sandbox)',
                txHash: `0x${crypto.randomBytes(32).toString('hex')}`,
                anchored: true,
                timestamp: Date.now(),
                certHash: certHash,
                mode: 'sandbox'
            };
        }

        // Testnet mode - real blockchain
        try {
            console.log(`⛓️  [TESTNET] Anchoring certificate ${refId} to blockchain...`);

            const tx = await this.contract.anchorCertificate(refId, `0x${certHash}`);
            console.log(`⏳ Transaction sent: ${tx.hash}`);

            const receipt = await tx.wait();
            console.log(`✅ Transaction confirmed in block ${receipt.blockNumber}`);

            return {
                network: 'Hardhat Local',
                txHash: receipt.transactionHash,
                blockNumber: receipt.blockNumber,
                anchored: true,
                timestamp: Date.now(),
                certHash: certHash,
                mode: 'testnet'
            };
        } catch (error) {
            console.error('❌ Blockchain anchoring failed:', error.message);

            // Graceful fallback to sandbox
            return {
                network: 'Sandbox (Fallback)',
                txHash: `0x${crypto.randomBytes(32).toString('hex')}`,
                anchored: false,
                error: error.message,
                timestamp: Date.now(),
                certHash: certHash,
                mode: 'fallback'
            };
        }
    }

    /**
     * Verify certificate against blockchain
     * @param {string} refId - Certificate reference ID
     * @param {Object} certificateData - Certificate data to verify
     * @returns {Promise<Object>} Verification result
     */
    async verifyCertificate(refId, certificateData) {
        const certHash = this.generateHash(certificateData);

        // Sandbox mode - always return verified
        if (this.mode === 'sandbox') {
            console.log(`✓ [SANDBOX] Certificate ${refId} verified`);
            return {
                verified: true,
                onChain: true,
                message: 'Sandbox verification successful',
                certHash: certHash
            };
        }

        // Testnet mode - verify on blockchain
        try {
            console.log(`🔍 [TESTNET] Verifying certificate ${refId} on blockchain...`);

            const isValid = await this.contract.verifyCertificate(refId, `0x${certHash}`);
            const [onChainHash, timestamp, exists] = await this.contract.getCertificate(refId);

            console.log(`${isValid ? '✅' : '❌'} Verification result: ${isValid}`);

            return {
                verified: isValid,
                onChain: exists,
                message: isValid ? 'Certificate verified on blockchain' : 'Hash mismatch or not found',
                certHash: certHash,
                onChainHash: onChainHash,
                timestamp: timestamp.toString()
            };
        } catch (error) {
            console.error('❌ Blockchain verification failed:', error.message);

            return {
                verified: false,
                onChain: false,
                error: error.message,
                message: 'Verification failed - blockchain error'
            };
        }
    }

    /**
     * Get blockchain mode
     * @returns {string} Current mode (sandbox/testnet)
     */
    getMode() {
        return this.mode;
    }

    /**
     * Check if blockchain is initialized
     * @returns {boolean} Initialization status
     */
    isInitialized() {
        return this.initialized;
    }
}

// Export singleton instance
module.exports = new BlockchainService();

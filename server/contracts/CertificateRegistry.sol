// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title CertificateRegistry
 * @dev Stores certificate hashes on blockchain for verification
 * Privacy-compliant: Only stores hash + refId, no personal data
 */
contract CertificateRegistry {
    struct Certificate {
        bytes32 certHash;
        uint256 timestamp;
        bool exists;
    }
    
    mapping(string => Certificate) public certificates;
    
    event CertificateAnchored(
        string indexed refId, 
        bytes32 certHash, 
        uint256 timestamp
    );
    
    /**
     * @dev Anchor a certificate hash to the blockchain
     * @param refId Unique reference ID for the certificate
     * @param certHash SHA-256 hash of certificate data
     */
    function anchorCertificate(string memory refId, bytes32 certHash) public {
        require(!certificates[refId].exists, "Certificate already anchored");
        require(certHash != bytes32(0), "Invalid certificate hash");
        
        certificates[refId] = Certificate({
            certHash: certHash,
            timestamp: block.timestamp,
            exists: true
        });
        
        emit CertificateAnchored(refId, certHash, block.timestamp);
    }
    
    /**
     * @dev Verify if a certificate hash matches the on-chain record
     * @param refId Reference ID to verify
     * @param certHash Hash to verify against
     * @return bool True if hash matches and certificate exists
     */
    function verifyCertificate(string memory refId, bytes32 certHash) public view returns (bool) {
        return certificates[refId].exists && certificates[refId].certHash == certHash;
    }
    
    /**
     * @dev Get certificate details from blockchain
     * @param refId Reference ID to query
     * @return certHash The stored certificate hash
     * @return timestamp When the certificate was anchored
     * @return exists Whether the certificate exists
     */
    function getCertificate(string memory refId) public view returns (
        bytes32 certHash,
        uint256 timestamp,
        bool exists
    ) {
        Certificate memory cert = certificates[refId];
        return (cert.certHash, cert.timestamp, cert.exists);
    }
}

const hre = require("hardhat");

/**
 * Deployment script for CertificateRegistry smart contract
 * Run: npx hardhat run scripts/deploy.js --network localhost
 */
async function main() {
    console.log("🚀 Deploying CertificateRegistry contract...");

    // Get the contract factory
    const CertificateRegistry = await hre.ethers.getContractFactory("CertificateRegistry");

    // Deploy the contract
    const registry = await CertificateRegistry.deploy();
    await registry.deployed();

    console.log("✅ CertificateRegistry deployed to:", registry.address);
    console.log("\n📝 Update your .env file with:");
    console.log(`CONTRACT_ADDRESS=${registry.address}`);
    console.log("\n🔑 Don't forget to set PRIVATE_KEY in .env");

    // Get deployer account
    const [deployer] = await hre.ethers.getSigners();
    console.log("\n👤 Deployed by:", deployer.address);
    console.log("💰 Account balance:", (await deployer.getBalance()).toString());
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("❌ Deployment failed:", error);
        process.exit(1);
    });

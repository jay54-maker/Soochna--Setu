require("@nomiclabs/hardhat-ethers");

/**
 * Hardhat configuration for Soochna Setu blockchain integration
 * Supports local development and testnet deployment
 */
module.exports = {
    solidity: {
        version: "0.8.0",
        settings: {
            optimizer: {
                enabled: true,
                runs: 200
            }
        }
    },
    networks: {
        hardhat: {
            chainId: 1337,
            mining: {
                auto: true,
                interval: 0
            }
        },
        localhost: {
            url: "http://127.0.0.1:8545",
            chainId: 1337
        }
    },
    paths: {
        sources: "./contracts",
        tests: "./test",
        cache: "./cache",
        artifacts: "./artifacts"
    }
};

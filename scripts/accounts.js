require("dotenv").config();
const { ethers } = require("hardhat");

async function main() {
    const accounts = await ethers.getSigners();
    console.log("Accounts available in Hardhat:");
    accounts.forEach((account, index) => {
        console.log(`${index + 1}: ${account.address}`);
    });
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});

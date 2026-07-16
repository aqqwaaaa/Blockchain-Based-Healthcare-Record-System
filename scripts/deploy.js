const hre = require("hardhat");

async function main() {
  // Get the contract to deploy
  const HealthRecord = await hre.ethers.getContractFactory("HealthRecord");

  console.log("Deploying HealthRecord contract...");
  const healthRecord = await HealthRecord.deploy(); // Deploy contract

  await healthRecord.waitForDeployment(); // Correct method for Hardhat/Ethers v6

  console.log("HealthRecord deployed to:", await healthRecord.getAddress());
}

// Run the script
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

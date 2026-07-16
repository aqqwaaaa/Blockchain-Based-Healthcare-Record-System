// Load environment variables from .env
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { ethers } = require("ethers");

const app = express();
app.use(express.json()); // Allows JSON requests
app.use(cors()); // Enables frontend-backend communication

// Load environment variables
const PORT = process.env.PORT || 5000;
const GANACHE_RPC_URL = process.env.GANACHE_RPC_URL;
const PRIVATE_KEY = process.env.PRIVATE_KEY;
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;

// Connect to Ganache blockchain
const provider = new ethers.JsonRpcProvider(GANACHE_RPC_URL);
const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
const contractABI = require("./abi.json"); // Load your contract ABI
const contract = new ethers.Contract(CONTRACT_ADDRESS, contractABI, wallet);

app.get("/", (req, res) => {
  res.send("Healthcare Blockchain Backend Running!");
});

//  Serve contract address to frontend
app.get("/contract-address", (req, res) => {
  res.json({ contractAddress: CONTRACT_ADDRESS });
});

//   Upload Medical Record (Store IPFS Hash on Blockchain)
app.post("/upload", async (req, res) => {
  try {
    console.log("Incoming request:", req.body);
    const { ipfsHash } = req.body;

    if (!ipfsHash) {
      return res.status(400).json({ error: "No IPFS hash provided" });
    }

    const tx = await contract.uploadRecord(ipfsHash);

    console.log(" Transaction sent, waiting for confirmation...");
    await tx.wait();
    
    console.log("  Successfully stored in blockchain. Tx:", tx.hash);
    res.json({ message: "Record uploaded!", txHash: tx.hash });

  } catch (error) {
    console.error(" Error storing IPFS hash on blockchain:", error);
    res.status(500).json({ error: error.reason || error.message || "Unknown error" });
  }
});

//   Grant Access to a Doctor
app.post("/grant-access", async (req, res) => {
  try {
    const { doctorAddress } = req.body;

    if (!doctorAddress) {
      return res.status(400).json({ error: "Doctor address is required" });
    }

    console.log(` Granting access to doctor: ${doctorAddress}`);

    // Call the grantAccess function on the smart contract
    const tx = await contract.grantAccess(doctorAddress);
    await tx.wait(); // Wait for confirmation

    console.log("   Access granted successfully! Tx:", tx.hash);
    res.json({ message: "Access granted successfully!", transactionHash: tx.hash });

  } catch (error) {
    console.error("  Error granting access:", error);
    res.status(500).json({ error: "Failed to grant access" });
  }
});

//   Start the backend server
app.listen(PORT, () => {
  console.log(`  Server running on http://localhost:${PORT}`);
});

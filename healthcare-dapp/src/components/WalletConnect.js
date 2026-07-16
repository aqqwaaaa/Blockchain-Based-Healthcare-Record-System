import React, { useState } from "react";
import { ethers } from "ethers";
import UploadRecord from "./UploadRecord";  // Assuming it's in the same directory
import RetrieveRecord from "./RetrieveRecord";  // Assuming it's in the same directory

const WalletConnect = ({ setWallet }) => {
  const [walletAddress, setWalletAddress] = useState("");

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("MetaMask is required to connect!");
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      setWalletAddress(address);
      setWallet(address);  // Pass wallet address to parent component, if needed

    } catch (error) {
      console.error("Wallet connection failed:", error);
    }
  };

  return (
    <div>
      {walletAddress ? (
        <div>
          <p>Connected: {walletAddress}</p>
          {/* Pass walletAddress as a prop to the child components */}
          <UploadRecord walletAddress={walletAddress} />
          <RetrieveRecord walletAddress={walletAddress} />
        </div>
      ) : (
        <button onClick={connectWallet}>Connect Wallet</button>
      )}
    </div>
  );
};

export default WalletConnect;

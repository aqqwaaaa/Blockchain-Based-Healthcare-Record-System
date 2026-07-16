import React, { useState, useEffect } from "react";
import axios from "axios";
import { ethers } from "ethers";

const RetrieveRecord = () => {
  const [ipfsHash, setIpfsHash] = useState("");
  const [recordURL, setRecordURL] = useState("");
  const [contractAddress, setContractAddress] = useState("");

  // Fetch contract address from backend on component mount
  useEffect(() => {
    const fetchContractAddress = async () => {
      try {
        const response = await axios.get("http://localhost:5000/contract-address");
        setContractAddress(response.data.contractAddress);
      } catch (error) {
        console.error("Error fetching contract address:", error);
      }
    };

    fetchContractAddress();
  }, []);

  const fetchRecord = async () => {
    if (!ipfsHash) {
      alert("Enter an IPFS hash!");
      return;
    }

    try {
      // Construct IPFS URL
      const url = `https://ipfs.io/ipfs/${ipfsHash}`;

      // Check if the file exists on IPFS before setting the link
      await axios.get(url); // If the request fails, it means the file is not available
      setRecordURL(url);
    } catch (error) {
      alert("Invalid IPFS hash or file not found!");
    }
  };

  return (
    <div>
      <h2>Retrieve Medical Record</h2>
      <input
        type="text"
        placeholder="Enter IPFS Hash"
        value={ipfsHash}
        onChange={(e) => setIpfsHash(e.target.value)}
      />
      <button onClick={fetchRecord}>Retrieve</button>

      {recordURL && (
        <div>
          <p>Record Found:</p>
          <a href={recordURL} target="_blank" rel="noopener noreferrer">
            View Record
          </a>
        </div>
      )}
    </div>
  );
};

export default RetrieveRecord;

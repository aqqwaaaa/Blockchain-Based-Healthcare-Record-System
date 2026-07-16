import React, { useState, useEffect } from "react";
import axios from "axios";
import { ethers } from "ethers";

const UploadRecord = ({ wallet }) => {
  const [file, setFile] = useState(null);
  const [ipfsHash, setIpfsHash] = useState("");
  const [loading, setLoading] = useState(false);  // Loading state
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

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const uploadToIPFS = async () => {
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      console.log("📡 Uploading to IPFS...");

      const response = await axios.post("https://api.pinata.cloud/pinning/pinFileToIPFS", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          pinata_api_key: process.env.REACT_APP_PINATA_API_KEY,
          pinata_secret_api_key: process.env.REACT_APP_PINATA_SECRET_KEY,
        },
      });

      const hash = response.data.IpfsHash;
      setIpfsHash(hash);

      console.log("IPFS Upload Successful. CID:", hash);
      alert("Record uploaded! IPFS Hash: " + hash);

      console.log("Sending IPFS hash to backend:", { ipfsHash: hash });

      // Send the IPFS hash to the backend to store it on the blockchain
      const backendResponse = await axios.post("http://localhost:5000/upload", { ipfsHash: hash });

      console.log("Backend Response:", backendResponse.data);
      alert("IPFS hash successfully stored on blockchain!");
    } catch (error) {
      console.error("Upload failed:", error.response ? error.response.data : error.message);
      alert("Upload failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Upload Medical Record</h2>
      <input type="file" onChange={handleFileChange} />
      <button onClick={uploadToIPFS} disabled={loading}>
        {loading ? <span className="loading-spinner"></span> : "Upload"}
      </button>
      {ipfsHash && <p className="ipfs-hash">IPFS Hash: {ipfsHash}</p>}
    </div>
  );
};

export default UploadRecord;

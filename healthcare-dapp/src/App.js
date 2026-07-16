import React, { useState, useEffect } from "react";
import UploadRecord from "./components/UploadRecord";
import RetrieveRecord from "./components/RetrieveRecord";
import GrantAccess from "./components/GrantAccess"; // New component for granting access
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("upload");
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  // Simulate loading screen delay
  useEffect(() => {
    setTimeout(() => {
      setFadeOut(true); // Start fading out
      setTimeout(() => setLoading(false), 1000); // Hide loading after fade effect
    }, 2500);
  }, []);

  // Connect to MetaMask
  useEffect(() => {
    async function fetchAccount() {
      if (window.ethereum) {
        try {
          const accounts = await window.ethereum.request({
            method: "eth_accounts",
          });
          if (accounts.length > 0) {
            setAccount(accounts[0]); // Store the connected account
          } else {
            setAccount(null); // Handle no connected account
          }
        } catch (error) {
          console.error("Error fetching MetaMask account:", error);
        }
      } else {
        console.warn("MetaMask not detected");
      }
    }

    fetchAccount();

    if (window.ethereum) {
      window.ethereum.on("accountsChanged", (accounts) => {
        setAccount(accounts.length > 0 ? accounts[0] : null);
      });
    }
  }, []);

  if (loading) {
    return (
      <div className={`loading-screen ${fadeOut ? "fade-out" : ""}`}>
        <h1>Loading Dashboard...</h1>
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Healthcare dApp</h2>
        <ul>
          <li>
            <button onClick={() => setActivePage("upload")}>Upload Record</button>
          </li>
          <li>
            <button onClick={() => setActivePage("retrieve")}>Retrieve Records</button>
          </li>
          <li>
            <button onClick={() => setActivePage("grant-access")}>Grant Access</button>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <header>
          <p>Connected: {account ? `${account.substring(0, 6)}...${account.slice(-4)}` : "Not Connected"}</p>
        </header>
        <div className="content-area">
          {activePage === "upload" && <UploadRecord account={account} />}
          {activePage === "retrieve" && <RetrieveRecord account={account} />}
          {activePage === "grant-access" && <GrantAccess account={account} />}
        </div>
      </div>
    </div>
  );
}

export default App;

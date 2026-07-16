import React, { useState } from "react";

const GrantAccess = ({ account }) => {
    const [doctorAddress, setDoctorAddress] = useState("");
    const [message, setMessage] = useState("");

    const handleGrantAccess = async () => {
        try {
            const response = await fetch("http://localhost:5000/grant-access", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ doctorAddress }),
            });

            const data = await response.json();
            if (response.ok) {
                setMessage(`Access granted! Tx Hash: ${data.transactionHash}`);
            } else {
                setMessage(`Error: ${data.error}`);
            }
        } catch (error) {
            console.error(error);
            setMessage("Failed to grant access");
        }
    };

    return (
        <div className="grant-access-container">
            <h2>Grant Access to Doctor</h2>
            <input
                type="text"
                placeholder="Enter Doctor's Ethereum Address"
                value={doctorAddress}
                onChange={(e) => setDoctorAddress(e.target.value)}
            />
            <button onClick={handleGrantAccess}>Grant Access</button>
            <p>{message}</p>
        </div>
    );
};

export default GrantAccess;

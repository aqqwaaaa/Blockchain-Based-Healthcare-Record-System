// SPDX-License-Identifier: HAU
pragma solidity ^0.8.0;

contract HealthRecord {
    address public owner;
    mapping(address => string) private records; // Store medical records
    mapping(address => mapping(address => bool)) private accessControl; // Patient → (Doctor → Permission)

    // Event to signal that a new medical record has been uploaded
    event RecordUploaded(address indexed patient, string ipfsHash);

    // Event to signal when access is granted to a doctor
    event AccessGranted(address indexed patient, address indexed doctor);

    // Constructor to set the owner (deployer of the contract)
    constructor() {
        owner = msg.sender;
    }

    // Upload medical record (only patient can upload)
    // This method stores the IPFS hash for the caller (the patient)
    function uploadRecord(string memory ipfsHash) public {
        // Only the patient can upload their record
        records[msg.sender] = ipfsHash;
        emit RecordUploaded(msg.sender, ipfsHash);
    }

    // Grant access to a doctor (only patient can grant access)
    function grantAccess(address doctor) public {
        require(doctor != address(0), "Invalid doctor address");
        accessControl[msg.sender][doctor] = true;
        emit AccessGranted(msg.sender, doctor);
    }

    // Retrieve medical record (Only the patient or an authorized doctor can access)
    function getRecord(address patient) public view returns (string memory) {
        require(msg.sender == patient || accessControl[patient][msg.sender], "Access denied");
        return records[patient];
    }
}

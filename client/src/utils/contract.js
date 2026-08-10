import { ethers } from "ethers";
import abi from "../abi/HealthRecord.json";

const contractAddress = process.env.REACT_APP_CONTRACT_ADDRESS || "0xC7cB69FE22f61aD6F8E4aA7b7be85B4815948e25"; 

export const getContract = async () => {
  if (!window.ethereum) {
    throw new Error("MetaMask is not installed");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  const contract = new ethers.Contract(contractAddress, abi.abi, signer);
  return contract;
};

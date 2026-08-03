 import { BrowserProvider, Contract } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "./contract";

export async function getContract() {
  if (!window.ethereum) {
    alert("Please install MetaMask.");
    return null;
  }

  const provider = new BrowserProvider(window.ethereum);

  await provider.send("eth_requestAccounts", []);

  const signer = await provider.getSigner();

  return new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
}
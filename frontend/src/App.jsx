import "./App.css";
import { getContract } from "./contracts/blockchain";

function App() {

  const connectWallet = async () => {
    const contract = await getContract();

    if (contract) {
      alert("Wallet Connected!");
      console.log(contract);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>BlockSentinel</h1>

      <button onClick={connectWallet}>
        Connect MetaMask
      </button>
    </div>
  );
}

export default App;
import hre from "hardhat";

async function main() {
  // Connect to the configured network
  const { ethers } = await hre.network.connect();

  console.log("Deploying BlockSentinel...");

  const BlockSentinel = await ethers.getContractFactory("BlockSentinel");
  const blockSentinel = await BlockSentinel.deploy();

  await blockSentinel.waitForDeployment();

  console.log("====================================");
  console.log("BlockSentinel deployed successfully!");
  console.log("Contract Address:", await blockSentinel.getAddress());
  console.log("====================================");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
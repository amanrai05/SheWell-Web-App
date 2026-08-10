const { ethers } = require("ethers");
async function main() {
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
  const code = await provider.getCode("0x5FbDB2315678afecb367f032d93F642f64180aa3");
  console.log("Code length:", code.length);
}
main();

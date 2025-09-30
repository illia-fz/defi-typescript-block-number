// flashLoan.ts
// TypeScript example connecting to Ethereum using ethers.js to query the latest block number
import { ethers } from 'ethers'

async function main() {
  const provider = new ethers.providers.JsonRpcProvider('https://mainnet.infura.io/v3/YOUR_INFURA_PROJECT_ID')
  const blockNumber = await provider.getBlockNumber()
  console.log('Current Ethereum block number:', blockNumber)
}

main().catch((error) => {
  console.error('Error:', error)
})

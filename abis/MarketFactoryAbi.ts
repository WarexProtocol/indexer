export const MarketFactoryAbi = [
  {
    "type": "event",
    "name": "MarketCreated",
    "inputs": [
      {
        "name": "owner",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "market",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "name",
        "type": "string",
        "indexed": false,
        "internalType": "string"
      },
      {
        "name": "maturity",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      },
      {
        "name": "asset",
        "type": "address",
        "indexed": false,
        "internalType": "address"
      },
      {
        "name": "feeBPS",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "StrategyManagerUpdated",
    "inputs": [
      {
        "name": "oldManager",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "newManager",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      }
    ],
    "anonymous": false
  },
  {
    "type": "function",
    "name": "createCommunityMarket",
    "inputs": [
      {"name": "name", "type": "string", "internalType": "string"},
      {"name": "maturity", "type": "uint256", "internalType": "uint256"},
      {"name": "asset", "type": "address", "internalType": "address"},
      {"name": "feeBPS", "type": "uint256", "internalType": "uint256"}
    ],
    "outputs": [{"name": "", "type": "address", "internalType": "address"}],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "createOfficialMarket",
    "inputs": [
      {"name": "name", "type": "string", "internalType": "string"},
      {"name": "maturity", "type": "uint256", "internalType": "uint256"},
      {"name": "asset", "type": "address", "internalType": "address"},
      {"name": "feeBPS", "type": "uint256", "internalType": "uint256"}
    ],
    "outputs": [{"name": "", "type": "address", "internalType": "address"}],
    "stateMutability": "nonpayable"
  }
] as const;

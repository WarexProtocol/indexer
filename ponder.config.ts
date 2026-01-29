import { createConfig } from "ponder";
import { http } from "viem";

import { MarketFactoryAbi } from "./abis/MarketFactoryAbi";
import { WarexMarketAbi } from "./abis/WarexMarketAbi";

export default createConfig({
  database: {
    kind: "pglite",
  },
  chains: {
    baseSepolia: {
      id: 84532,
      rpc: http(process.env.RPC_URL),
    },
  },
  contracts: {
    MarketFactory: {
      chain: "baseSepolia",
      abi: MarketFactoryAbi,
      address: "0xD3f35813498468Db3182E29cf1230edBCF065AF8",
      startBlock: 36974050,
    },
    WarexMarket: {
      chain: "baseSepolia",
      abi: WarexMarketAbi,
      // @ts-expect-error - Factory pattern is supported but types are outdated
      factory: {
        address: "0xD3f35813498468Db3182E29cf1230edBCF065AF8",
        event: "MarketCreated",
        parameter: "market",
      },
      startBlock: 36974050,
    },
  },
});

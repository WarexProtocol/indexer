import { ponder } from "ponder:registry";
import { market } from "../ponder.schema";

ponder.on("MarketFactory:MarketCreated", async ({ event, context }) => {
  const { owner, market: marketAddress, name, maturity, asset, feeBPS } = event.args;

  await context.db.insert(market).values({
    id: marketAddress.toLowerCase(),
    name: name,
    owner: owner.toLowerCase(),
    maturity: maturity,
    asset: asset.toLowerCase(),
    feeBPS: feeBPS,
    isOfficial: false, // This could be determined by checking if caller is owner/admin
    isMatured: false,
    truePool: 0n,
    falsePool: 0n,
    totalPool: 0n,
    createdAt: event.block.timestamp,
    transactionHash: event.transaction.hash,
  });
});

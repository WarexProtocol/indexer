import { ponder } from "ponder:registry";
import { market, prediction, rewardClaim } from "../ponder.schema";

ponder.on("WarexMarket:PredictionMade", async ({ event, context }) => {
  const { user, prediction: userPrediction, amount } = event.args;
  const marketAddress = event.log.address.toLowerCase();
  const predictionId = `${event.transaction.hash}-${event.log.logIndex}`;

  // Update market pools
  const existingMarket = await context.db.find(market, {
    id: marketAddress,
  });

  if (existingMarket) {
    const newTruePool = userPrediction
      ? existingMarket.truePool + amount
      : existingMarket.truePool;
    const newFalsePool = !userPrediction
      ? existingMarket.falsePool + amount
      : existingMarket.falsePool;

    await context.db
      .update(market, { id: marketAddress })
      .set({
        truePool: newTruePool,
        falsePool: newFalsePool,
        totalPool: newTruePool + newFalsePool,
      });
  }

  // Create prediction (each transaction is a separate prediction)
  await context.db.insert(prediction).values({
    id: predictionId,
    marketId: marketAddress,
    user: user.toLowerCase(),
    prediction: userPrediction,
    amount: amount,
    claimed: false,
    timestamp: event.block.timestamp,
  });
});

ponder.on("WarexMarket:MarketMatured", async ({ event, context }) => {
  const { outcome, winningPool, losingPool } = event.args;
  const marketAddress = event.log.address.toLowerCase();

  await context.db
    .update(market, { id: marketAddress })
    .set({
      isMatured: true,
      outcome: outcome,
      maturedAt: event.block.timestamp,
    });
});

ponder.on("WarexMarket:RewardClaimed", async ({ event, context }) => {
  const { user, amount, profit } = event.args;
  const marketAddress = event.log.address.toLowerCase();
  const userId = `${marketAddress}-${user.toLowerCase()}`;
  const claimId = `${event.transaction.hash}-${event.log.logIndex}`;

  // Update prediction as claimed
  await context.db
    .update(prediction, { id: userId })
    .set({
      claimed: true,
      rewardAmount: amount,
      profit: profit,
    });

  // Record claim
  await context.db.insert(rewardClaim).values({
    id: claimId,
    marketId: marketAddress,
    user: user.toLowerCase(),
    amount: amount,
    profit: profit,
    timestamp: event.block.timestamp,
  });
});

ponder.on("WarexMarket:FeesWithdrawn", async ({ event, context }) => {
  // Optional: Track fee withdrawals if needed
  // This can be extended to create a feeWithdrawal table
});

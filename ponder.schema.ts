import { onchainTable } from "ponder";

export const market = onchainTable("market", (t) => ({
  id: t.text().primaryKey(), // market address
  name: t.text().notNull(),
  owner: t.text().notNull(),
  maturity: t.bigint().notNull(),
  asset: t.text().notNull(),
  feeBPS: t.bigint().notNull(),
  isOfficial: t.boolean().notNull(),
  isMatured: t.boolean().notNull().default(false),
  outcome: t.boolean(),
  truePool: t.bigint().notNull().default(0n),
  falsePool: t.bigint().notNull().default(0n),
  totalPool: t.bigint().notNull().default(0n),
  createdAt: t.bigint().notNull(),
  maturedAt: t.bigint(),
  transactionHash: t.text().notNull(),
}));

export const prediction = onchainTable("prediction", (t) => ({
  id: t.text().primaryKey(), // marketAddress-userAddress
  marketId: t.text().notNull(),
  user: t.text().notNull(),
  prediction: t.boolean().notNull(),
  amount: t.bigint().notNull(),
  claimed: t.boolean().notNull().default(false),
  rewardAmount: t.bigint(),
  profit: t.bigint(),
  timestamp: t.bigint().notNull(),
}));

export const rewardClaim = onchainTable("reward_claim", (t) => ({
  id: t.text().primaryKey(), // txHash-logIndex
  marketId: t.text().notNull(),
  user: t.text().notNull(),
  amount: t.bigint().notNull(),
  profit: t.bigint().notNull(),
  timestamp: t.bigint().notNull(),
}));

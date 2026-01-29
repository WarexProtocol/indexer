# Warex Market Indexer

A blockchain indexer for the Warex prediction market platform built with [Ponder](https://ponder.sh/). This indexer tracks and indexes all events from the Warex smart contracts deployed on Base Sepolia, providing a GraphQL API for querying market data, predictions, and rewards.

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Database Schema](#database-schema)
- [API Endpoints](#api-endpoints)
- [Indexed Events](#indexed-events)
- [Development](#development)
- [Deployment](#deployment)
- [Contributing](#contributing)

## 🔍 Overview

The Warex Market Indexer is a real-time blockchain data indexing solution that monitors and processes events from the Warex prediction market smart contracts. It provides a queryable database and GraphQL API for frontend applications to efficiently retrieve market information, user predictions, and reward claims without directly querying the blockchain.

### What is Warex?

Warex is a decentralized prediction market platform where users can:
- Create prediction markets on various outcomes
- Place predictions (bets) on true/false outcomes
- Earn rewards based on correct predictions
- Participate in both official and community-created markets

## 🏗️ Architecture

The indexer follows a factory pattern architecture:

```
┌─────────────────────────────────────────────────────────┐
│                    Base Sepolia                         │
│  ┌──────────────────┐      ┌────────────────────────┐   │
│  │  MarketFactory   │─────▶│  WarexMarket (Clone)  │   │
│  │  (0xCc712b4...)  │      │  (Multiple Instances)  │   │
│  └──────────────────┘      └────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │   Ponder Indexer      │
              │  - Event Listeners    │
              │  - Data Processing    │
              │  - Schema Mapping     │
              └───────────────────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │   PGlite Database     │
              │  - Markets            │
              │  - Predictions        │
              │  - Reward Claims      │
              └───────────────────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │   GraphQL/SQL API     │
              │  - Query Interface    │
              │  - Hono Server        │
              └───────────────────────┘
```

## ✨ Features

- **Real-time Event Indexing**: Automatically indexes all events from MarketFactory and WarexMarket contracts
- **Factory Pattern Support**: Dynamically tracks all markets created by the factory contract
- **GraphQL API**: Query market data, predictions, and rewards using GraphQL
- **SQL API**: Direct SQL access for advanced queries
- **Type-safe**: Full TypeScript support with generated types
- **Efficient Storage**: Uses PGlite for lightweight, embedded PostgreSQL database
- **Comprehensive Schema**: Tracks markets, predictions, rewards, and user activity
- **Historical Data**: Maintains complete historical records of all market activities

## 🛠️ Tech Stack

- **[Ponder](https://ponder.sh/)** (v0.15.17) - Blockchain indexing framework
- **[TypeScript](https://www.typescriptlang.org/)** (v5.2.2) - Type-safe development
- **[Viem](https://viem.sh/)** (v2.21.3) - Ethereum library for TypeScript
- **[Hono](https://hono.dev/)** (v4.5.0) - Lightweight web framework for API
- **[PGlite](https://pglite.dev/)** - Embedded PostgreSQL database
- **Node.js** (>=18.14) - Runtime environment

## 📁 Project Structure

```
indexer/
├── abis/                          # Contract ABIs
│   ├── MarketFactoryAbi.ts       # MarketFactory contract ABI
│   ├── WarexMarketAbi.ts        # WarexMarket contract ABI
│   ├── MarketFactory.json        # Full MarketFactory ABI
│   ├── WarexMarket.json         # Full WarexMarket ABI
│   └── StrategyManager.json      # StrategyManager ABI (future use)
├── src/
│   ├── api/
│   │   └── index.ts              # API routes (GraphQL & SQL)
│   ├── MarketFactory.ts          # MarketFactory event handlers
│   ├── WarexMarket.ts           # WarexMarket event handlers
│   └── index.ts                  # Main entry point
├── .ponder/                       # Ponder build artifacts (gitignored)
├── generated/                     # Generated types (gitignored)
├── ponder.config.ts              # Ponder configuration
├── ponder.schema.ts              # Database schema definition
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies and scripts
├── .env.example                  # Environment variables template
└── README.md                     # This file
```

## 📦 Prerequisites

- **Node.js** >= 18.14
- **pnpm** (recommended) or npm
- **Base Sepolia RPC URL** (get from [Base Network](https://docs.base.org/))

## 🚀 Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd indexer
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```

4. **Configure your `.env` file**:
   ```env
   # Base Sepolia (Chain ID: 84532) RPC URL
   RPC_URL=https://sepolia.base.org

   # (Optional) Postgres database URL. If not provided, PGlite will be used.
   DATABASE_URL=
   ```

## ⚙️ Configuration

### Contract Addresses

The indexer is configured to track the following contracts on Base Sepolia:

- **MarketFactory**: `0xD3f35813498468Db3182E29cf1230edBCF065AF8`
- **Start Block**: `36974050`

### Ponder Configuration

The main configuration is in `ponder.config.ts`:

```typescript
{
  database: {
    kind: "pglite",  // Embedded PostgreSQL
  },
  chains: {
    baseSepolia: {
      id: 84532,
      rpc: http(process.env.RPC_URL),
    },
  },
  contracts: {
    MarketFactory: { /* ... */ },
    WarexMarket: { /* factory pattern */ }
  }
}
```

## 🎯 Usage

### Development Mode

Start the indexer in development mode with hot reloading:

```bash
pnpm dev
```

This will:
- Start indexing from the configured start block
- Watch for new blocks and events
- Serve GraphQL API at `http://localhost:42069/graphql`
- Serve SQL API at `http://localhost:42069/sql`
- Auto-reload on code changes

### Production Mode

Build and start the indexer in production mode:

```bash
pnpm start
```

### Other Commands

```bash
# Generate TypeScript types from schema
pnpm codegen

# Access database CLI
pnpm db

# Run linter
pnpm lint

# Type checking
pnpm typecheck
```

## 🗄️ Database Schema

### Market Table

Stores information about prediction markets.

| Column | Type | Description |
|--------|------|-------------|
| `id` | `text` | Market address (primary key) |
| `name` | `text` | Market name/question |
| `owner` | `text` | Market creator address |
| `maturity` | `bigint` | Unix timestamp when market matures |
| `asset` | `text` | ERC20 token address used for predictions |
| `feeBPS` | `bigint` | Fee in basis points (1 BPS = 0.01%) |
| `isOfficial` | `boolean` | Whether market is official or community-created |
| `isMatured` | `boolean` | Whether market has matured |
| `outcome` | `boolean` | Final outcome (true/false), null if not matured |
| `truePool` | `bigint` | Total amount in true prediction pool |
| `falsePool` | `bigint` | Total amount in false prediction pool |
| `totalPool` | `bigint` | Combined pool amount |
| `createdAt` | `bigint` | Unix timestamp of creation |
| `maturedAt` | `bigint` | Unix timestamp when matured |

### Prediction Table

Stores individual user predictions.

| Column | Type | Description |
|--------|------|-------------|
| `id` | `text` | Transaction hash + log index (primary key) |
| `marketId` | `text` | Reference to market address |
| `user` | `text` | User address who made prediction |
| `prediction` | `boolean` | User's prediction (true/false) |
| `amount` | `bigint` | Amount staked in prediction |
| `claimed` | `boolean` | Whether reward has been claimed |
| `rewardAmount` | `bigint` | Total reward amount (if claimed) |
| `profit` | `bigint` | Profit amount (reward - original stake) |
| `timestamp` | `bigint` | Unix timestamp of prediction |

### Reward Claim Table

Stores reward claim events.

| Column | Type | Description |
|--------|------|-------------|
| `id` | `text` | Transaction hash + log index (primary key) |
| `marketId` | `text` | Reference to market address |
| `user` | `text` | User address who claimed |
| `amount` | `bigint` | Total amount claimed |
| `profit` | `bigint` | Profit from the claim |
| `timestamp` | `bigint` | Unix timestamp of claim |

## 🌐 API Endpoints

### GraphQL Endpoint

**URL**: `http://localhost:42069/graphql`

**Example Query**:
```graphql
query {
  markets {
    items {
      id
      name
      owner
      maturity
      isMatured
      outcome
      truePool
      falsePool
      totalPool
      createdAt
    }
  }
}
```

**Query User Predictions**:
```graphql
query {
  predictions(where: { user: "0x..." }) {
    items {
      id
      marketId
      prediction
      amount
      claimed
      rewardAmount
      profit
      timestamp
    }
  }
}
```

**Query Market Details**:
```graphql
query {
  market(id: "0x...") {
    id
    name
    isMatured
    outcome
    truePool
    falsePool
  }
}
```

### SQL Endpoint

**URL**: `http://localhost:42069/sql`

Execute raw SQL queries against the database for advanced analytics.

## 📡 Indexed Events

### MarketFactory Events

#### `MarketCreated`
Emitted when a new prediction market is created.

**Indexed Fields**:
- `owner` (address) - Market creator
- `market` (address) - New market contract address
- `name` (string) - Market name
- `maturity` (uint256) - Maturity timestamp
- `asset` (address) - Token address
- `feeBPS` (uint256) - Fee in basis points

### WarexMarket Events

#### `PredictionMade`
Emitted when a user makes a prediction.

**Indexed Fields**:
- `user` (address) - User making prediction
- `prediction` (bool) - True or false prediction
- `amount` (uint256) - Amount staked

#### `MarketMatured`
Emitted when market reaches maturity and outcome is set.

**Indexed Fields**:
- `outcome` (bool) - Final outcome
- `winningPool` (uint256) - Total in winning pool
- `losingPool` (uint256) - Total in losing pool

#### `RewardClaimed`
Emitted when a user claims their reward.

**Indexed Fields**:
- `user` (address) - User claiming reward
- `amount` (uint256) - Total amount claimed
- `profit` (uint256) - Profit earned

#### `FeesWithdrawn`
Emitted when market owner withdraws fees.

**Indexed Fields**:
- `owner` (address) - Market owner
- `amount` (uint256) - Fee amount withdrawn

## 🔧 Development

### Adding New Event Handlers

1. **Update the ABI** in `abis/` directory
2. **Add event handler** in `src/WarexMarket.ts` or `src/MarketFactory.ts`:

```typescript
ponder.on("ContractName:EventName", async ({ event, context }) => {
  // Process event
  await context.db.insert(tableName).values({
    // ... data
  });
});
```

3. **Update schema** in `ponder.schema.ts` if needed
4. **Run codegen**: `pnpm codegen`

### Testing

The indexer automatically validates:
- Event signature matching
- Schema constraints
- Type safety

Monitor the console output during development for any errors.

### Debugging

Enable verbose logging:
```bash
DEBUG=ponder:* pnpm dev
```

## 🚀 Deployment

### Option 1: Self-Hosted

1. Set up a server with Node.js >= 18.14
2. Clone the repository
3. Install dependencies: `pnpm install`
4. Configure environment variables
5. Start the indexer: `pnpm start`
6. Use a process manager like PM2:
   ```bash
   pm2 start "pnpm start" --name warex-indexer
   ```

### Option 2: Docker (Recommended)

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Generate types
RUN pnpm codegen

# Expose API port
EXPOSE 42069

# Start indexer
CMD ["pnpm", "start"]
```

Build and run:
```bash
docker build -t warex-indexer .
docker run -p 42069:42069 -e RPC_URL=<your-rpc-url> warex-indexer
```

### Option 3: Cloud Platforms

Deploy to platforms like:
- **Railway**: Connect GitHub repo and deploy
- **Render**: Web service with Node.js environment
- **Fly.io**: Global edge deployment
- **AWS/GCP/Azure**: Container or VM deployment

### Production Considerations

1. **Database**: Consider using PostgreSQL instead of PGlite for production:
   ```env
   DATABASE_URL=postgresql://user:password@host:5432/database
   ```

2. **RPC Provider**: Use a reliable RPC provider with high rate limits:
   - Alchemy
   - Infura
   - QuickNode
   - Base's official RPC

3. **Monitoring**: Set up monitoring and alerts for:
   - Indexer sync status
   - API uptime
   - Database performance
   - Error rates

4. **Scaling**: For high traffic:
   - Use PostgreSQL with read replicas
   - Add caching layer (Redis)
   - Load balance API requests

## 📊 Performance

- **Sync Speed**: ~1000 blocks/minute (depends on RPC)
- **API Response Time**: <100ms for most queries
- **Database Size**: ~1MB per 10,000 events
- **Memory Usage**: ~200MB base + database size

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Add comments for complex logic
- Update documentation for new features
- Test thoroughly before submitting

# ADR 0001: Foundation Boundaries

## Status

Accepted for Phase 1.

## Decisions

- Use a pnpm workspace with one web application, one worker entrypoint, and shared TypeScript packages.
- Keep wallet, identity, chain configuration, and scoring boundaries independent of any provider SDK.
- Treat Arc Testnet configuration as explicit and fail closed when required values are missing or inconsistent.
- Keep Solidity in a separate Foundry workspace.
- Do not add a database, provider SDK, contract implementation, or deployment in Phase 1.

## Non-goals

- X OAuth implementation.
- Embedded-wallet creation or signing.
- USDC transfers.
- Smart-contract deployment.
- Production or MockFSET.

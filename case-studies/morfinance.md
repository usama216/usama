# MOR Finance Developer Academy: Multi-Chain Web3 Education

**Live:** https://morfinance.ai · **Portfolio id:** 17 · **Images:** `public/assets/images/morfinance/`
**Source:** `D:\usama-dev\Mor-Finance-Developer-Academy` (GitHub: JohnEgbonwon/Mor-Finance-Developer-Academy, client repo)

## Snapshot

| | |
|---|---|
| Industry | Web3 / developer education / ed-tech |
| Company | Morfinance AI Ltd (UK company no. 17384490, London) |
| Audience | Web2 developers, university cohorts, Web3 builders; pitched to grant programmes (Arbitrum Foundation, Optimism Collective, Base, Solana Foundation, Gitcoin, Polkadot, Aptos, Starknet) |
| Stack (confirmed from source + live) | **Frontend:** React 18, TypeScript, Vite (SPA, `#root`), CodeMirror 6 (JS/HTML/CSS/JSON/Markdown and Solidity language modes), esbuild-wasm (in-browser bundling), highlight.js, `@solana/web3.js`, QR codes. **Backend:** FastAPI (Python), compiler adapter services, seed scripts, tests. **Contracts:** Arbitrum (Solidity / Stylus). Auth: GitHub OAuth SSO plus Web3 wallet connect |
| Your role | **To confirm** (portfolio says: Full Stack Developer) |

## The problem
Web3 education is mostly passive video. Learners don't get to compile and deploy real contracts across different chains, and grant programmes can't verify what students actually shipped.

## Product modules (app sidebar)
| Module | Route | What it does |
|---|---|---|
| About | `/about` | Mission and architecture, university onboarding programme |
| Web3 Developer Academy | `/academy` | Multichain curriculum, 7 levels with quizzes (requires login) |
| My Dashboard | `/dashboard` | Progress, deployed contracts, XP |
| **AI DApp Builder** | `/builder` | Generate, edit, compile and test EVM DApps with AI |
| **Web3 Sandbox IDE** | `/sandbox` | Write, compile and deploy Solidity, Rust (Stylus/Anchor), Cairo 2.0, Move, ink! |
| AI Mentor (OpenClaw) | — | Real-time guidance; **Hermes** does automated contract audits and code review |
| Community Forum | — | Discussion |
| Hackathons & Grants | `/hackathons` | Join hackathons, submit, judging status |
| Web3 Career Portal | `/careers` | Jobs, internships, bounties, grants, filtered by ecosystem and language |
| Mainnet Leaderboard | `/leaderboard` | Rank builders by on-chain activity; submit a transaction for verification |
| Web3 Credentials | — | On-chain verifiable, non-transferable certificates |
| Subscription Plans | — | Premium features |

Onboarding options: Fast Track Student Enrollment · Launch Developer Portal · GitHub SSO · Connect Web3 Wallet.

## Supported ecosystems
Ethereum (Solidity, Hardhat, Foundry, OpenZeppelin) · Arbitrum (Nitro + Stylus WASM with Rust/C++) · Optimism (OP Stack Superchain) · Base (OnchainKit, Smart Wallets, gasless paymasters) · Polygon (PoS, CDK, zkEVM) · Solana (Sealevel, Anchor) · Starknet (Cairo 2.0, account abstraction) · Aptos (MoveVM) · Polkadot (Substrate, ink!)

## Architecture (from README)
```
React + Vite + CodeMirror IDE ──► FastAPI gateway
                                   ├─ Compiler adapter engine → solc | Stylus | Anchor | Move | Cairo/Scarb | ink!
                                   ├─ Telemetry engine → verifies deployments on Arbiscan, BaseScan, OP Etherscan,
                                   │                      Solscan, AptosScan, Voyager, Subscan, Etherscan (testnets)
                                   └─ AI mentorship service (streaming hints, audits)
```
**Grant telemetry KPIs:** verified deployments, compiler execution time (<400 ms target), gas-efficiency benchmarks. The repo also includes a security checklist, a compliance audit report (PDF), and 21/21 tests passing (README badge).

## Design notes
Dark navy and purple theme, neon gradient headings, a persistent left sidebar app shell with a breadcrumb top bar, a large "MORFINANCE DEV ACADEMY" brand tile, emoji-iconed module cards, and chain cards with brand colours.

## Screenshots in the portfolio
`main` hero · `1` onboarding / modules · `2` supported ecosystems · `3` Sandbox IDE · `4` AI DApp Builder · `5` About · `6` Career portal · `7` Hackathons

## To confirm
- [ ] Which modules you personally built (DApp Builder? sandbox? telemetry backend?)
- [ ] AI model / provider behind OpenClaw and Hermes
- [ ] Deployment (Render, as `docs/dapp-builder/deployment-render.md` suggests?)
- [ ] Results: students enrolled, contracts deployed, grants won

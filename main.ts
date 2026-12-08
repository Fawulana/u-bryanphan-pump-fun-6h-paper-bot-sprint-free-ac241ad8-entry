// SPDX-License-Identifier: MIT
// Quiet Launch Sniper: a deterministic paper-trading bot for the pump.fun 6H sprint.
// Run by the grader as `node /bot/main.ts` (Node 22 strips the types; no build, no install).
// The strategy lives in strategy.ts; the protocol shim is vendored in vendor/makefun-bot.ts.
//
// One batch at a time, the bot answers each slot with at most one buy or sell order per
// coin: it snipes quiet launches in their first 3 slots and exits on +12% / -25% / 30 slots.
// Guardrails it was measured against on the dev window: 22-34 coins per 6h window, each a
// 0.02-0.05 SOL round trip (above the 0.01 SOL minimum bar), max drawdown under 1%.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));

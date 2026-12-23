export type Case = { slug: string; headline: string; problem: string; built: string; proof: string }

/** The stories told on the home page. Slugs match projects.ts. */
export const CASES: Case[] = [
  { slug: 'majoroak', headline: 'A full game world, built from the pixels to the blockchain',
    problem: 'Most crypto games are a token with a thin game attached.',
    built: 'A pixel city with dungeons, fishing, forging, a player market and duels, plus the Rust program on Solana that handles its items and trades.',
    proof: 'Live on Solana devnet. 41 native tests cover all 26 instructions, and 61 on chain checks pass.' },
  { slug: 'aetherion', headline: 'A village where the AI characters remember you',
    problem: 'Game characters repeat the same lines and forget you the moment you leave.',
    built: 'As lead architect I designed AI characters with jobs, plans and memory, and built the real time backend that runs their world. Walk up to anyone and talk.',
    proof: 'A working world with live chat and memory that carries over between sessions.' },
  { slug: 'rabapay', headline: 'Money across borders, with the controls a finance team needs',
    problem: 'Moving money between countries means juggling banks, wallets and exchanges.',
    built: 'As lead contributor I worked on stablecoin wallets for EVM, TRON and Solana, bank accounts in five currencies, live conversion, and the business side: verification, team roles, cards and an API.',
    proof: 'Live today, with access roles, an audit log and a second person approving price changes.' },
  { slug: 'zetora', headline: 'A wallet you talk to, that warns you before you lose money',
    problem: 'People approve crypto transactions they cannot read.',
    built: 'You type "Swap 2 GNOT to GNS". It prepares the transaction, test runs it, and says in plain words what leaves, what comes back and what looks risky.',
    proof: 'Real trades placed from chat on mainnet. Delivered by a small team in one week.' },
  { slug: 'edgier', headline: 'Insurance that pays on proof, not on a vote',
    problem: 'After a hack, a claim usually waits for a committee to agree.',
    built: 'Contracts that check cryptographic proof of the loss and release the payout. Anyone can trigger a valid one.',
    proof: 'Deployed on Creditcoin testnet, with a working site you can open.' },
]

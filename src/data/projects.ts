export type Project = {
  slug: string
  title: string
  genre: string
  role: string
  year: string
  pitch: string
  points: string[]
  stack: string[]
  url?: string
  note?: string
  proof?: Array<{ label: string; url: string }>
}

export const PROJECTS: Project[] = [
  {
    slug: 'majoroak', title: 'Major Oak City', genre: 'On chain pixel RPG', role: 'Creator and developer', year: '2026',
    pitch: 'An outlaw RPG on Solana. Raid the Sheriff\u2019s vaults, fish the mill pond, forge gear and trade it at the fair.',
    points: ['Turn based fights through a 16 room vault, with bosses', 'Items can leave the game as tokens in your own wallet', 'One Rust program runs items, market and duels, live on devnet'],
    stack: ['Rust', 'Solana', 'Next.js', 'TypeScript', 'Redis'],
  },
  {
    slug: 'aetherion', title: 'Aetherion City', genre: 'AI agent simulation', role: 'Lead architect', year: '2025',
    pitch: 'A village of AI characters with jobs, plans and memory. Walk up to anyone and talk.',
    points: ['Agents keep their memory between sessions', 'Live chat with each character', 'Real time backend streams the world to the browser'],
    stack: ['Python', 'FastAPI', 'WebSockets', 'TypeScript'],
  },
  {
    slug: 'rabapay', title: 'RabaPay', genre: 'Cross border payments', role: 'Lead contributor, Sequio Holdings', year: '2026',
    pitch: 'Send, hold and convert money across borders, with stablecoin wallets beside virtual bank accounts.',
    points: ['USDT and USDC on EVM, TRON and Solana', 'Accounts in NGN, USD, GBP, EUR and CAD', 'Business onboarding, team roles, cards and API keys'],
    stack: ['Next.js', 'Express', 'Prisma', 'Solana'], url: 'https://rabapay.com', note: 'Shown with sample data',
  },
  {
    slug: 'zetora', title: 'Zetora Wallet', genre: 'AI crypto wallet', role: 'Co creator', year: '2026',
    pitch: 'A Gno.land wallet you talk to. It test runs every transaction, then tells you in plain words what leaves and what comes back.',
    points: ['Browser extension and web app', 'AI spending with a cap and end date the network enforces', 'Zetora Guard contract live on mainnet'],
    stack: ['TypeScript', 'React', 'Gno', 'LLM tool calling'], url: 'https://zetawallet.vercel.app',
    proof: [
      { label: 'AI sell trade', url: 'https://gnoscan.io/transactions/details?txhash=dJfJZhbmXeUXs2U1gSqM4XvkJsxDNtUuJVV1kKxK3h0%3D&chainId=gnoland-1' },
      { label: 'AI buy trade', url: 'https://gnoscan.io/transactions/details?txhash=oFbKfncHC9feg3KU5FFORqAh7PdtFDNUySEkMnt0tpg%3D&chainId=gnoland-1' },
      { label: 'Guard contract', url: 'https://gno.land/r/g17ua6tue6kglxxj95f3asrpm4e2ytwgq4f977xq/zetora/guard' },
    ],
  },
  {
    slug: 'edgier', title: 'Edgier', genre: 'On chain insurance', role: 'Protocol engineer, Osin Labs', year: '2026',
    pitch: 'Cover for smart contracts that pays from cryptographic proof of the loss. No committee, no vote.',
    points: ['Claims settle from proof of the event', 'Anyone can trigger a valid payout', 'Deployed on Creditcoin testnet'],
    stack: ['Solidity', 'TypeScript', 'Creditcoin'], url: 'https://frontend-six-fawn-28.vercel.app',
  },
  {
    slug: 'aegirmart', title: 'AEGIRMART', genre: 'Event contract trading', role: 'Engineer, Osin Labs', year: '2026',
    pitch: 'Swipe to trade one minute and five minute BTC and ETH markets, or let a bot do it.',
    points: ['Market maker, quant and AI strategies', 'Every call scored against how the market settled', 'Runs on Somnia testnet'],
    stack: ['TypeScript', 'React', 'Somnia'], url: 'https://aegirmart.vercel.app',
  },
  {
    slug: 'clutch', title: 'Clutch', genre: 'Social trading extension', role: 'Founder', year: '2025',
    pitch: 'Everyone looking at the same token page lands in the same live chat room, without knowing each other first.',
    points: ['Rooms open from the page you are on', 'Works beside the chart you already use', 'Its Solana token peaked at a $34M market cap'],
    stack: ['Chrome extension', 'JavaScript', 'Solana'], note: 'Footage is blurred for privacy',
  },
  {
    slug: 'talentpips', title: 'TalentPips', genre: 'Prop trading platform', role: 'Contributor, Sequio Holdings', year: '2026',
    pitch: 'Funded trading accounts with an AI coach that reads every trade.',
    points: ['Loss limit rules on MetaTrader 5 accounts', 'Two factor login', 'Account sync'],
    stack: ['Next.js', 'Express', 'Prisma', 'MetaTrader 5'], url: 'https://www.talentpips.com', note: 'Shown with sample data',
  },
  {
    slug: 'bastoid', title: 'Bastoid', genre: 'Token launch site', role: 'Designer and developer', year: '2026',
    pitch: 'A fatherless asteroid with a grudge. A loud, animated launch page for a Solana token.',
    points: ['Animated hero and lore', 'Tokenomics and phase roadmap', 'Built to work on any screen'],
    stack: ['HTML', 'CSS', 'JavaScript'], url: 'https://bastoid.vercel.app',
  },
]

export const MORE: Array<{ title: string; what: string; url?: string }> = [
  { title: 'Lang Wallet', what: 'Backend APIs and chat based DeFi for an AI crypto wallet' },
  { title: 'Ballistic v4', what: 'Team built Solana trading and launch platform' },
  { title: 'Fuzzy Maze', what: 'A 3D maze escape game in the browser', url: 'https://fuzzy-maze.vercel.app' },
  { title: 'Fuzzy Scanner', what: 'Multi agent Solana contract auditor covering 14 vulnerability classes' },
  { title: 'Viper Casino', what: 'Play to earn games with provably fair contracts', url: 'https://venom-theta.vercel.app' },
  { title: 'MegaETH Prediction', what: 'Prediction markets with oracle results and automatic payouts' },
  { title: 'UFC Prediction', what: 'Fight picks with live stats, scoring and leaderboards' },
]

export const reel = (slug: string) => `/reels/${slug}.mp4`
export const poster = (slug: string) => `/reels/${slug}.jpg`

export type Job = { role: string; company: string; dates?: string; points: string[] }

export const NAME = 'Maruf Olarewaju'
export const RESUME = '/Maruf_Olarewaju_Resume.pdf'
export const EMAIL = 'kavanihmohd@gmail.com'

export const JOBS: Job[] = [
  { role: 'Co creator, AI and wallet security', company: 'Zetora Wallet', dates: 'Dec 2026 to now', points: [
    'Built an AI wallet for Gno.land, as a browser extension and web app.',
    'Built the scanner that test runs each transaction before signing.',
    'Shipped with a small team in one week for the Gnome Tavern hackathon.'] },
  { role: 'Senior full stack and fintech engineer', company: 'Sequio Holdings', dates: 'Jul 2026 to now', points: [
    'RabaPay: lead contributor to a cross border payments platform.',
    'Added access roles, audit logs, second person approval, alerts and runbooks.',
    'TalentPips and TradeFlow: contributed to trading platforms, from loss limits to live prices.'] },
  { role: 'Blockchain engineer, trading infrastructure', company: 'ChainID', dates: 'Jul 2026 to now', points: [
    'Ballistic v4: fixed funding and sell failures in a team built Solana trading platform.',
    'Tested launches with real funds and reconciled every deposit, fee and return on chain.',
    'Noxa: built a token launchpad with permanently locked Uniswap V3 liquidity.'] },
  { role: 'Protocol and AI agent engineer', company: 'Osin Labs', dates: 'Aug 2026 to Sep 2026', points: [
    'Edgier: insurance that pays from cryptographic proof of the loss.',
    'AEGIRMART: automated strategies and an interface for event contracts.',
    'NeoCiph Agent: an autonomous trading agent with a decision log.'] },
  { role: 'Independent AI and blockchain engineer', company: 'Freelance and open source', dates: 'May 2026 to now', points: [
    'Built a search toolkit over 250,000+ tokens that won a live NFT treasure hunt run by an AI agent.',
    'Fuzzy Scanner: a multi agent auditor that grades Solana contracts A to F.',
    'Market making and game playing bots.'] },
  { role: 'Lead architect and full stack developer', company: 'Aetherion City', dates: 'Aug 2025 to Dec 2025', points: [
    'Designed a world whose AI characters keep their memory between sessions.',
    'Built the real time backend for player and agent interactions.'] },
  { role: 'Founder and lead engineer', company: 'Clutch', dates: 'Feb 2025 to Aug 2025', points: [
    'Chrome extension that puts everyone on the same token page in one live chat.',
    'Its Solana token reached a $34M market cap at its peak.'] },
  { role: 'Blockchain backend and AI developer', company: 'Lang Wallet', dates: 'Jul 2023 to Jun 2026', points: [
    'Backend APIs for an AI wallet with chat based DeFi actions.',
    'Bundled multi step transactions and assistants reachable through iMessage.',
    '99.9% uptime with logging, monitoring and error handling.'] },
  { role: 'Lead developer', company: 'PredictionBets', points: [
    'Prediction markets with oracle results and automatic payouts.',
    'UFC predictions with live stats, scoring and leaderboards.',
    'Viper Casino: play to earn games with provably fair contracts.'] },
]

export const EDUCATION = [
  { what: 'Bachelor of Engineering', where: 'Kwara State University, Malete', when: '2019 to 2024' },
  { what: 'Hashgraph Developer Certification', where: 'Blockchain Training Alliance', when: '2023' },
  { what: 'Blockchain Development', where: 'Alchemy University', when: '2021' },
]

// Every skill names the work that shows it, so nothing here is a self given score.
export const SKILLS: Array<{ label: string; items: Array<[skill: string, proof: string]> }> = [
  { label: 'Fintech and backend', items: [
    ['Node.js, Express, PostgreSQL', 'RabaPay'],
    ['Access roles, approvals, audit logs', 'RabaPay'],
    ['API keys and webhooks', 'RabaPay for Business'],
    ['Live prices and trading rules', 'TalentPips, TradeFlow'],
    ['Alerts, runbooks, production support', 'RabaPay']] },
  { label: 'AI', items: [
    ['Agents and tool calling', 'Zetora, NeoCiph'],
    ['Multi agent systems', 'Fuzzy Scanner'],
    ['Spending limits and guardrails', 'Zetora'],
    ['Chat assistants', 'Lang Wallet'],
    ['Adversarial AI testing', 'NFT treasure hunt win']] },
  { label: 'Frontend', items: [
    ['React and TypeScript', 'Zetora, AEGIRMART'],
    ['Next.js', 'RabaPay, TalentPips'],
    ['Browser extensions', 'Zetora, Clutch'],
    ['Three.js and WebGL', 'Fuzzy Maze, this site']] },
  { label: 'Blockchain', items: [
    ['Solidity', 'Edgier, Noxa'],
    ['Rust programs on Solana', 'Major Oak City'],
    ['Solana trading and Jito bundles', 'Ballistic'],
    ['Gno contracts', 'Zetora Guard'],
    ['Contract auditing', 'Fuzzy Scanner']] },
]
export const ALSO = ['Python', 'FastAPI', 'Django', 'Go', 'MongoDB', 'MySQL', 'Redis', 'Docker', 'CI/CD', 'AWS', 'Vercel', 'Railway', 'Sentry']

export const SOCIALS = [
  { label: 'X', handle: '@Kavaniih', href: 'https://x.com/Kavaniih' },
  { label: 'LinkedIn', handle: 'View profile', href: 'https://www.linkedin.com/in/olarewaju-gbamoyin-2760ab458/' },
  { label: 'GitHub', handle: 'Kavanih', href: 'https://github.com/Kavanih' },
]

export const links = {
  github: 'https://github.com/MuradErtas',
  linkedin: 'https://www.linkedin.com/in/abdullah-murad-ertaskin/',
  email: 'muradbalzan@gmail.com',
  resume: '/MuradErtaskinCV.pdf',
} as const

export const categories = [
  'Machine learning',
  'Systems & simulation',
  'Data & automation',
  'Web development',
] as const

export type Category = (typeof categories)[number]

export type Project = {
  title: string
  href: string
  category: Category
  description: string
  stack: readonly string[]
  action: string
  artwork: 'market' | 'models' | 'terminal' | 'snake' | 'analytics' | 'workflow' | 'web'
}

export const projectCatalog = {
  marketMaker: {
    title: 'Market Maker Simulator',
    href: '/market-maker-sim',
    category: 'Systems & simulation',
    description: 'An exchange simulator with a price-time priority matching engine, inventory-aware quoting and a dashboard that streams order-book activity over WebSockets.',
    stack: ['Python', 'FastAPI', 'React', 'WebSockets'],
    action: 'Explore simulator',
    artwork: 'market',
  },
  modelComparison: {
    title: 'Transformer vs. LSTM',
    href: '/slmcomparison',
    category: 'Machine learning',
    description: 'Two small language models built and trained in PyTorch. Run the same prompt through both and compare their generated text side by side.',
    stack: ['PyTorch', 'BPE', 'Next.js'],
    action: 'Compare models',
    artwork: 'models',
  },
  keyValueStore: {
    title: 'C++ Key-Value Store',
    href: '/key-value-store',
    category: 'Systems & simulation',
    description: 'A Redis-inspired TCP server with a worker pool, key expiry and crash recovery through an append-only write-ahead log.',
    stack: ['C++20', 'TCP', 'CMake', 'Docker'],
    action: 'Read case study',
    artwork: 'terminal',
  },
  snake: {
    title: 'RL Snake',
    href: '/rlsnake',
    category: 'Machine learning',
    description: 'Watch four deep Q-learning checkpoints play Snake and compare how the agent behaves from random moves to trained play.',
    stack: ['Python', 'PyTorch', 'DQN'],
    action: 'Watch agents play',
    artwork: 'snake',
  },
  quantium: {
    title: 'Quantium Retail Analytics',
    href: '/quantium',
    category: 'Data & automation',
    description: 'An interactive Dash app for exploring retail sales trends and comparing performance across regions after a pricing change.',
    stack: ['Python', 'Pandas', 'Dash'],
    action: 'Explore dashboard',
    artwork: 'analytics',
  },
  automation: {
    title: 'Web Automation Kit',
    href: '/web-automation-kit',
    category: 'Data & automation',
    description: 'Reusable, configuration-driven workflows for browser testing, forms, downloads, and extracting structured data from tables.',
    stack: ['Python', 'Selenium', 'Configuration'],
    action: 'See workflows',
    artwork: 'workflow',
  },
  scraper: {
    title: 'Web Scraper Demo',
    href: '/webscraper-demo',
    category: 'Data & automation',
    description: 'A browser-based data collection demo with structured extraction and an interactive Streamlit interface.',
    stack: ['Python', 'Selenium', 'Streamlit'],
    action: 'View demo',
    artwork: 'workflow',
  },
  streamlit: {
    title: 'Streamlit Demo',
    href: '/streamlit-demo',
    category: 'Data & automation',
    description: 'A Python web app that makes data easy to explore through interactive charts and controls.',
    stack: ['Python', 'Streamlit', 'Data visualisation'],
    action: 'View demo',
    artwork: 'analytics',
  },
  portfolio: {
    title: 'Portfolio Website',
    href: '/portfolio-website',
    category: 'Web development',
    description: 'A responsive Next.js site that brings independent demos, Python APIs and project case studies together.',
    stack: ['Next.js', 'TypeScript', 'Vercel'],
    action: 'See the build',
    artwork: 'web',
  },
} as const satisfies Record<string, Project>

export const projects = Object.values(projectCatalog)

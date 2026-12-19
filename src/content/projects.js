// Case studies. Facts come from the resume or the old jyrai.com pages.
// Fields marked TODO need Jay's input; never fill them with guesses.
export const projects = [
  {
    slug: 'saic-pnt-platform',
    title: 'PNT Receiver Analysis Platform',
    org: 'SAIC',
    role: 'Associate Systems Engineer',
    period: '2025 – present',
    areas: ['Software', 'Systems'],
    stack: ['Python', 'Vue.js', 'PyQt', 'Electron'],
    featured: true,
    summary: 'One engineering workflow for receiver collection, filtering, visualization, and post-processing.',
    // No metrics for the PNT platform: any figures need security review first (Jay, 2026-12-19).
    metrics: [],
    sections: [
      { heading: 'The problem', body: ['Receiver collection, filtering, visualization, and post-processing lived in separate steps.'] },
      {
        heading: 'What I built',
        body: [
          'A full-stack platform with live antenna ingestion, recorded-data playback, and historical-data analysis.',
          'Co-led the move of a legacy PyQt application to Vue, restoring functionality and fixing defects.',
          'Licensing and Electron-based desktop packaging for external customer distribution on Windows.',
          'A reengineered raw bitstream pipeline using Python parallel processing.',
        ],
      },
      { heading: 'Notes', body: ['Content limited to security-cleared resume material.'] },
    ],
    links: {},
  },
  {
    slug: 'duo-watch',
    title: 'Duo Watch',
    org: 'Personal project',
    role: 'Solo',
    period: '2026',
    areas: ['Software', 'Security'],
    stack: ['Vue 3', 'Vite', 'FastAPI', 'Playwright', 'Chrome extension', 'unittest'],
    featured: true,
    summary: 'A local monitor that watched Apple Store in-store pickup for a specific iPhone and alerted me when it was available.',
    notice: 'Personal tool, run locally by one user. It never submits payment or handles credentials. I got my iPhone Duo because of it.',
    metrics: [],
    sections: [
      {
        heading: 'What it does',
        body: [
          'Watches Apple Store in-store pickup for a specific iPhone near a ZIP code, alerts on today or tomorrow availability, then stops.',
          'A standalone Chrome extension can also watch your normal Apple bag tab.',
        ],
      },
      {
        heading: 'Built to be safe by default',
        body: [
          'Pauses after 3 errors, never submits payment, and rejects foreign origins and hosts.',
          'Runs on loopback only, handles no credentials, and never logs session tokens.',
        ],
      },
      { heading: 'Stack', body: ['Vue 3 + Vite frontend, Python FastAPI backend, Playwright browser automation, unit tests with Python unittest, and a detailed README.'] },
    ],
    links: {},
  },
  {
    slug: 'webnote',
    title: 'Webnote',
    org: 'Personal project',
    role: 'Solo',
    period: 'In progress',
    areas: ['Software'],
    stack: ['Vue 3', 'TypeScript', 'Pinia', 'Milkdown', 'd3-force', 'FastAPI', 'Vitest'],
    featured: true,
    summary: 'A practice clone of Obsidian: markdown vaults, full-text search, a canvas, and a graph view.',
    notice: 'Built as practice by recreating Obsidian. It is not a commercial product and not meant to replace Obsidian.',
    metrics: [],
    sections: [
      {
        heading: 'What it does',
        body: ['Markdown notes organized in vaults, with a note index, full-text search, a canvas, and a force-directed graph of linked notes.'],
      },
      {
        heading: 'How it is built',
        body: [
          'Typed Vue 3 frontend with Pinia, Vue Router, the Milkdown editor, and d3-force/zoom for the graph.',
          'FastAPI backend with unit tests; Vitest, ESLint, oxlint, and Prettier on the frontend.',
        ],
      },
    ],
    links: {},
  },
  {
    slug: 'project-aria',
    title: 'Fine-Tuning Multimodal Models on Project Aria Data',
    org: 'UC Santa Cruz · Meta-sponsored course',
    role: 'Student researcher',
    period: 'Sep – Dec 2024',
    areas: ['ML'],
    stack: ['PyTorch', 'Vision-Language Models'],
    featured: true,
    summary: 'Scene classification and narration from smart-glasses video.',
    metrics: [
      { value: '100K+', label: 'annotated video frames', source: 'resume' },
      { value: '+13%', label: 'accuracy over the baseline model', source: 'resume' },
    ],
    sections: [
      { heading: 'Context', body: ['A UC Santa Cruz course sponsored by Meta, which supplied Project Aria smart-glasses hardware and extra access to research data.'] },
      { heading: 'What I did', body: ['Fine-tuned multimodal vision-language models using Meta Project Aria smart-glasses data with trajectory and object annotations. Parameter fine-tuning improved accuracy 13% over the baseline model.'] },
    ],
    links: {}, // TODO(Jay): repo / report, baseline, team size
  },
  {
    slug: 'optimus-full-stack',
    title: 'Full-Stack Web & Infrastructure',
    org: 'Optimus Cyber Technology',
    role: 'Full-Stack Developer Intern',
    period: 'Jun – Sep 2024',
    areas: ['Software', 'Security'],
    stack: ['React', 'Express', 'Node.js', 'Azure', 'Active Directory', 'IIS'],
    featured: false,
    summary: 'A responsive company site plus the Azure and Active Directory environment behind it.',
    metrics: [],
    sections: [
      {
        heading: 'What I built',
        body: [
          'Responsive website with React, Express, and Node.js, REST APIs, Google reCAPTCHA, and continuous deployment on Windows IIS.',
          'Azure VM and Active Directory environments: user access, server permissions, networking rules.',
        ],
      },
      { heading: 'Security work', body: ['Supported DFIR and cyber threat intelligence after a ransomware incident, researching dark-web infrastructure from an isolated VM.'] },
    ],
    links: {}, // TODO(Jay): live site / screenshots if allowed
  },
  {
    slug: 'codewithj',
    title: 'CodeWithJ',
    org: 'YouTube & web',
    role: 'Founder · Educator',
    period: '2022 – present',
    areas: ['Software', 'Teaching'],
    stack: ['Python', 'Flask', 'Nginx', 'Linode', 'Plotly'],
    featured: true,
    summary: 'Teaching algorithmic trading and programmatic market analysis.',
    metrics: [
      { value: '67K+', label: 'views', source: 'resume' },
      { value: '780+', label: 'subscribers', source: 'resume' },
    ],
    sections: [
      {
        heading: 'The channel',
        body: ['Started to keep examples of code I write; the audience turned it into a place for advice and follow-up questions.'],
      },
      {
        heading: 'Stock screener series',
        body: [
          'Market data from polygon.io and the Alpaca paper-trading API, TradingView-style charts in Plotly, and a Flask web app.',
          'A Flask resources site on Akamai/Linode with Nginx gives viewers project code and learning material.',
        ],
      },
    ],
    // Top 5 by views, read from the channel's public feed on 2026-12-19.
    videosAsOf: '2026-12-19',
    videos: [
      { id: 'cf6AUgpJn8w', title: 'Polygon.io Python Tutorial | Gathering Basic Stock Data', views: 15570 },
      { id: '2kkbYPBQvbk', title: 'Alpaca Trade API Python Tutorial | Creating Orders for Paper Trading', views: 9916 },
      { id: 'pG16lr9nlfY', title: 'Python Flask Tutorial | Using Flask Scheduler for your Web App', views: 6909 },
      { id: 'LLhb2cMcgZ4', title: 'Python TradingViewCharts In Your Flask Application with Alpaca API', views: 6314 },
      { id: 'xXng_eL3Fd0', title: 'Alpaca Trade API Python Tutorial | The Very Basics Getting Account Details', views: 5050 },
    ],
    links: {},
  },
  {
    slug: 'trading-research',
    title: 'Trading Research Tools',
    org: 'Personal project',
    role: 'Solo',
    period: '2022 – 2025',
    areas: ['Software', 'Data'],
    stack: ['Python', 'pandas', 'TA-Lib', 'asyncio', 'Polygon.io', 'Alpaca', 'Databento', 'Flask', 'Dash'],
    featured: false,
    summary: 'From my first stock scanners to rate-limited async scanning and futures order-flow analysis.',
    metrics: [],
    sections: [
      {
        heading: 'Stock scanner series: learning and early strategies',
        body: [
          'Learning projects that scanned tickers for Bollinger Band pullback setups with Polygon.io, TA-Lib, and pandas.',
          'Early versions added a Plotly Dash chart app, a Flask site with login, and Alpaca paper-trading scripts.',
          'The latest scanner moved from synchronous loops to asyncio/aiohttp with a concurrency limit, 429 rate-limit handling, and logging.',
        ],
      },
      {
        heading: 'Later tools',
        body: [
          'A Flask dashboard for an Alpaca paper-trading account, orders, and positions.',
          'CME futures order-flow analysis: volume delta by timeframe from Databento tick data.',
        ],
      },
    ],
    links: {},
  },
  {
    slug: 'real-time-poker',
    title: 'Real-Time Poker',
    org: 'Personal project',
    role: 'Solo',
    period: 'Prototype',
    areas: ['Software'],
    stack: ['Flask', 'Flask-SocketIO', 'SQLAlchemy', 'React', 'Vite', 'Node.js'],
    featured: false,
    summary: "Multiplayer Texas Hold'em with live game state over WebSockets and its own hand evaluator.",
    metrics: [],
    sections: [
      {
        heading: 'What it does',
        body: ['Tables, seats, hand history, and live game-state broadcast to every player, with a hand evaluator written from scratch.'],
      },
      {
        heading: 'How it is built',
        body: [
          'Playable prototype on Flask, Flask-SocketIO, Flask-Login, and SQLAlchemy.',
          'A rewrite has started with a React + Vite + Tailwind client and a Node server.',
        ],
      },
    ],
    links: {},
  },
  {
    slug: 'slugmart',
    title: 'SlugMart',
    org: 'UC Santa Cruz',
    role: 'Team member',
    period: 'Team course project',
    areas: ['Software'],
    stack: ['React', 'Firebase', 'Express', 'Docker', 'GitHub Actions'],
    featured: false,
    summary: 'A student marketplace for UCSC, delivered by a team over four sprints.',
    metrics: [{ value: '4', label: 'sprints with plans, burnup charts, and reports', source: 'project files' }],
    sections: [
      { heading: 'What it is', body: ['A marketplace where UCSC students can list and find items.'] },
      {
        heading: 'How it is built',
        body: [
          'React 18 with React Router, Firebase for the database and OAuth sign-in, and an Express server.',
          'Drag-and-drop and file uploads, a Dockerfile, and CI/CD with GitHub Actions.',
          'Final project for UCSC CSE115A'
        ],
      },
      { heading: 'Process', body: ['Run as an agile team project with sprint plans, burnup charts, and sprint reports.'] },
    ],
    links: {}, // TODO(Jay): repo link if public; your specific part of the work
  },
  {
    slug: 'nba-play-by-play',
    title: 'NBA Play-by-Play Modeling',
    org: 'Personal project',
    role: 'Solo',
    period: '2025',
    areas: ['Data', 'ML'],
    stack: ['Python', 'pandas', 'SQLite'],
    featured: false,
    summary: 'Turning a very large play-by-play dataset into per-player game stats for modeling.',
    metrics: [{ value: '1M', label: 'rows per streamed chunk', source: 'project files' }],
    sections: [
      {
        heading: 'What it does',
        body: [
          'Streams the dataset in 1M-row chunks with explicit dtypes so it runs on a laptop, building per-player game stats in SQLite.',
          'Splits the data by time: 2004–2017 for training and 2018 for testing.',
        ],
      },
      { heading: 'Status', body: ['Data preparation is done; the model is next.'] },
    ],
    links: {},
  },
  {
    slug: 'ddqn-trading',
    title: 'DDQN Stock Trading Research',
    org: 'ACM AI Research Lab',
    role: 'Project Lead',
    period: 'Nov 2023 – May 2024',
    areas: ['ML'],
    stack: ['Python', 'Deep RL', 'CNN'],
    featured: false,
    summary: 'Deep reinforcement learning agents optimized for long-term profitability.',
    metrics: [{ value: '3', label: 'models developed and tested', source: 'resume' }],
    sections: [
      { heading: 'What I led', body: ['Implementation of Double Deep Q-Networks with CNNs, including a residual network model.'] },
    ],
    links: {}, // TODO(Jay): results, repo
  },
  {
    slug: 'dinosaur-neat',
    title: 'DynoAI · Dino Game with NEAT',
    org: 'Personal project (early work)',
    role: 'Solo',
    period: '2021',
    areas: ['ML'],
    stack: ['Python', 'neat-python', 'pygame'],
    featured: false,
    summary: 'A clone of the Chrome dinosaur game where a NEAT population learns to jump over cacti.',
    metrics: [],
    sections: [
      {
        heading: 'The game',
        body: ['A pygame clone of the Chrome offline dinosaur game: a Dinosaur class (running, jumping, hitbox), cacti obstacles that scroll left, and a main game loop.'],
      },
      {
        heading: 'How it learns',
        body: [
          'Each dinosaur is a genome in a NEAT (NeuroEvolution of Augmenting Topologies) population.',
          'Fitness drops when a dinosaur hits a cactus, so each generation gets better at timing its jumps.',
          'A NEAT config file sets the population size, activation functions, and mutation rates.',
        ],
      },
    ],
    links: {}, // TODO(Jay): add the demo GIF from the old site (with alt text)
  },
]

export const findProject = (slug) => projects.find((p) => p.slug === slug)

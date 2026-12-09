export interface DemoScenario {
  id: string;
  label: string;
  group: "Pinned" | "Agents";
  statusTag: string;
  userPrompt: string;
  timestamp: string;
  toolSummary: string;
  assistantLead: string;
  cardTitle: string;
  cardMeta: string;
  rows: { who: string; time: string; summary: string; highlight?: boolean }[];
  followUpQuestion: string;
  quickActions: { id: string; label: string; response: string }[];
  composerPlaceholder: string;
  modelName: string;
}

export const LINKS = {
  launch: "https://portal.nousresearch.com/app",
  portal: "https://portal.nousresearch.com/",
  portalPlans: "https://portal.nousresearch.com/manage-subscription",
  desktopDownload: "https://hermesagent.com/#downloads",
  docs: "https://hermesagent.com/docs",
  github: "https://github.com/NousResearch/hermes-agent",
  discord: "https://discord.gg/nousresearch",
  business: "https://hermesagent.com/business",
  compare: "https://hermesagent.com/compare",
  cloud: "https://hermesagent.com/cloud",
  nous: "https://nousresearch.com",
  releases: "https://nousresearch.com/releases",
  careers: "https://nousresearch.com/careers",
  blog: "https://nousresearch.com/blog",
  shop: "https://shop.nousresearch.com",
  contact: "https://nousresearch.com/contact",
  privacy: "https://portal.nousresearch.com/privacy",
  terms: "https://portal.nousresearch.com/terms",
  x: "https://x.com/NousResearch",
  youtube: "https://youtube.com/@NousResearch",
  linkedin: "https://www.linkedin.com/company/nousresearch/",
  instagram: "https://www.instagram.com/nous_research/",
} as const;

export const CLI_INSTALL_CMD = "curl -fsSL https://hermesagent.com/install.sh | bash";

export const INTEGRATIONS = [
  "Telegram",
  "Discord",
  "Slack",
  "WhatsApp",
  "Signal",
  "Email",
  "macOS",
  "Windows",
  "Linux",
  "Docker",
  "SSH",
  "Singularity",
  "Modal",
] as const;

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: "inbox",
    label: "Inbox for today",
    group: "Agents",
    statusTag: "Now",
    userPrompt: "Go through my inbox, flag what needs a reply today, and draft the replies for me to approve.",
    timestamp: "Today at 7:58 AM",
    toolSummary: "Read 48 new emails in Gmail · 36s",
    assistantLead: "4 emails need a reply today. I drafted 3 of them for you to approve.",
    cardTitle: "Needs a reply today",
    cardMeta: "4 emails · 3 drafts ready",
    rows: [
      { who: "Lincoln Elementary", time: "7:42 AM", summary: "Field trip form due Friday · Draft ready" },
      { who: "Dr. Patel's office", time: "8:15 AM", summary: "Confirm Thursday at 3 PM · Draft ready" },
      { who: "Maya Chen", time: "9:03 AM", summary: "Dinner on Saturday? · Draft ready" },
      { who: "PG&E", time: "9:30 AM", summary: "Your bill went up $38 · Needs you", highlight: true },
    ],
    followUpQuestion: "Want to review the drafts first, or should I send them now?",
    quickActions: [
      {
        id: "1",
        label: "Review the drafts",
        response: "Opened all 3 drafts inline. Ready for edits before sending to Lincoln Elementary, Dr. Patel's office, and Maya Chen.",
      },
      {
        id: "2",
        label: "Send all 3 now",
        response: "Sent 3 approved replies via Gmail and flagged PG&E ($38 increase) in your Today checklist.",
      },
      {
        id: "3",
        label: "Do this every morning at 8",
        response: "Scheduled daily cron job 'inbox-triage' at 08:00 local time. Tomorrow's summary will arrive right here and on Telegram.",
      },
    ],
    composerPlaceholder: "Ask about your inbox",
    modelName: "Hermes-4 · Cloud",
  },
  {
    id: "research",
    label: "Kyoto in March",
    group: "Pinned",
    statusTag: "2h",
    userPrompt: "Compare ryokan availability near Higashiyama, early cherry blossom forecasts, and non-touristy coffee spots.",
    timestamp: "Today at 10:12 AM",
    toolSummary: "Ran 3 isolated research subagents + live browser checks · 42s",
    assistantLead: "3 subagents finished in parallel and saved your reusable travel skill.",
    cardTitle: "Kyoto Itinerary Matrix",
    cardMeta: "3 sources verified · Saved to memory",
    rows: [
      { who: "Higashiyama Ryokan", time: "Mar 24–28", summary: "2 cedar-bath suites open · Refundable rate" },
      { who: "Sakura Forecast", time: "2026 Peak", summary: "First bloom ~Mar 25 · Full bloom Apr 1" },
      { who: "Weekenders Coffee", time: "07:30 AM", summary: "Quiet courtyard roaster · 6 min walk" },
      { who: "Skill Updated", time: "Auto", summary: "Saved japan-rail-check.md for future trips", highlight: true },
    ],
    followUpQuestion: "Should I watch flight price drops every night or hold a ryokan room?",
    quickActions: [
      {
        id: "1",
        label: "Watch flight fares nightly",
        response: "Added nightly 22:00 fare watcher for KIX/ITM. I will ping Slack only if round-trip drops below your target.",
      },
      {
        id: "2",
        label: "Export to morning briefing",
        response: "Linked Kyoto updates to your weekly Sunday briefing note and persistent memory.",
      },
      {
        id: "3",
        label: "Draft 4-day walking map",
        response: "Generated an unhurried 4-day route grouping shrines by transit line to avoid midday crowds.",
      },
    ],
    composerPlaceholder: "Ask about your Kyoto trip",
    modelName: "Claude Sonnet · Research",
  },
  {
    id: "sandbox",
    label: "Nightly audit & PRs",
    group: "Agents",
    statusTag: "1d",
    userPrompt: "Spin up a Docker sandbox on main, run the integration suite, and summarize any flaky assertions.",
    timestamp: "Yesterday at 11:40 PM",
    toolSummary: "Executed pytest in isolated Docker backend · 19s",
    assistantLead: "142 passed inside Docker with 1 timing flake isolated to retry backoff.",
    cardTitle: "Sandbox Verification Report",
    cardMeta: "Docker backend · Zero host changes",
    rows: [
      { who: "API Gateway", time: "84 / 84", summary: "All OAuth and webhook signature checks green" },
      { who: "Sync Worker", time: "57 / 58", summary: "test_retry_jitter flaked once under load", highlight: true },
      { who: "Patch Skill", time: "Created", summary: "Remembered mock clock pattern for async backoff" },
    ],
    followUpQuestion: "Want me to open a fix branch in the sandbox and verify 10 consecutive runs?",
    quickActions: [
      {
        id: "1",
        label: "Patch & stress-test 10×",
        response: "Applied deterministic clock injection in sandbox container; 10/10 stress runs passed cleanly.",
      },
      {
        id: "2",
        label: "Send diff to Telegram",
        response: "Forwarded concise patch summary and timing logs to your Telegram thread.",
      },
      {
        id: "3",
        label: "Promote to nightly cron",
        response: "Registered 02:00 UTC sandbox test run with failure-only alerts.",
      },
    ],
    composerPlaceholder: "Ask about tests or deployments",
    modelName: "Docker Sandbox · Local",
  },
];

export interface SandboxBackend {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  command: string;
  details: string[];
}

export const SANDBOX_BACKENDS: SandboxBackend[] = [
  {
    id: "docker",
    name: "Docker",
    badge: "Container Isolation",
    tagline: "Ephemeral rootfs, dropped capabilities, and strict resource quotas per session.",
    command: "hermes run --sandbox docker --network restricted",
    details: ["Non-root UID isolation", "Workspace volume scoping", "Instant snapshot rollback"],
  },
  {
    id: "modal",
    name: "Modal",
    badge: "Serverless Cloud",
    tagline: "Scale heavy builds, Playwright suites, and batch jobs in burst cloud containers.",
    command: "hermes run --sandbox modal --cpu 4 --mem 8g",
    details: ["Zero local fan noise", "Pay-per-second compute", "Persistent artifact sync"],
  },
  {
    id: "ssh",
    name: "SSH",
    badge: "Remote Host",
    tagline: "Execute tools directly on your build server, homelab, or staging node over keys.",
    command: "hermes run --sandbox ssh://build-box-01",
    details: ["Native Linux toolchain", "Zero code upload needed", "Multi-host fleet routing"],
  },
  {
    id: "singularity",
    name: "Singularity",
    badge: "HPC & Rootless",
    tagline: "Unprivileged Apptainer/Singularity execution for cluster and GPU compute nodes.",
    command: "hermes run --sandbox singularity --nv",
    details: ["No root daemon required", "GPU passthrough ready", "Reproducible .sif images"],
  },
  {
    id: "local",
    name: "Local",
    badge: "Direct Workstation",
    tagline: "Fastest turnaround inside your project directory with explicit approval guardrails.",
    command: "hermes run --sandbox local",
    details: ["Sub-millisecond file I/O", "Uses local toolchain", "Interactive command guard"],
  },
];

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  cadence: string;
  badge?: string;
  bestFor: string;
  usage: string;
  models: string;
  hostedTools: string;
  cloudHosting: string;
  rateLimits: string;
  ctaLabel: string;
  ctaHref: string;
  featured?: boolean;
  highlights: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    cadence: "/ month",
    bestFor: "No card required · Optional PAYG credits",
    usage: "Free models · Optional PAYG top-ups",
    models: "Free models only",
    hostedTools: "Community / local tools",
    cloudHosting: "Local & self-hosted",
    rateLimits: "Standard",
    ctaLabel: "Start Free",
    ctaHref: LINKS.portal,
    highlights: ["Free models with no card required", "Optional pay-as-you-go credit top-ups", "Full open-source gateway & skills"],
  },
  {
    id: "plus",
    name: "Plus",
    price: "$20",
    cadence: "/ month",
    badge: "Popular",
    bestFor: "Everyday personal use",
    usage: "Shared baseline · Daily, weekly & monthly resets",
    models: "Free & 200+ paid models",
    hostedTools: "Web search, images, speech, cloud browser",
    cloudHosting: "1 Cloud agent · 4 GB RAM, 25 GB disk",
    rateLimits: "High",
    ctaLabel: "Start Plus",
    ctaHref: LINKS.portalPlans,
    featured: true,
    highlights: ["Always-on Cloud Hermes (4 GB RAM / 25 GB)", "Hosted web search, vision, voice & browser", "200+ frontier models + PAYG top-ups"],
  },
  {
    id: "super",
    name: "Super",
    price: "$100",
    cadence: "/ month",
    bestFor: "Frequent research and coding",
    usage: "5× Plus allowance · Daily, weekly & monthly resets",
    models: "Free & 200+ paid models",
    hostedTools: "Web search, images, speech, cloud browser",
    cloudHosting: "1 Cloud agent · 4 GB RAM, 100 GB disk",
    rateLimits: "High",
    ctaLabel: "Start Super",
    ctaHref: LINKS.portalPlans,
    highlights: ["5× Plus allowance for heavy daily research", "100 GB persistent cloud disk workspace", "Parallel subagents & scheduled workflows"],
  },
  {
    id: "ultra",
    name: "Ultra",
    price: "$200",
    cadence: "/ month",
    bestFor: "Heavy individual use",
    usage: "10× Plus allowance · Daily, weekly & monthly resets",
    models: "Free & 200+ paid models",
    hostedTools: "Web search, images, speech, cloud browser",
    cloudHosting: "1 Cloud agent · 8 GB RAM, 100 GB disk",
    rateLimits: "High",
    ctaLabel: "Start Ultra",
    ctaHref: LINKS.portalPlans,
    highlights: ["10× Plus capacity for deep continuous workloads", "Upgraded 8 GB RAM, 100 GB disk cloud machine", "Priority rate limits across hosted tools"],
  },
];

export const FAQS = [
  {
    q: "How does pricing work?",
    a: "Nous Portal (Hermes agent billing site) offers two ways to pay: subscriptions (Plus $20, Super $100, Ultra $200) are billed monthly by card and include Hermes Agent usage, hosted tools, and one cloud machine. Usage limits reset daily, weekly, and monthly, and you can cancel anytime. Pay as you go needs no subscription—add credits by card, and models, API calls, and extra cloud machines draw from your balance. Prefer to run it yourself? Hermes Agent is free and open source under the MIT license—download it and use any model provider.",
  },
  {
    q: "How do I get started?",
    a: "Choose Launch Hermes Agent, sign in, and your own cloud machine is provisioned in about a minute—always on and reachable from your phone. Prefer to run locally? Install Hermes Desktop on macOS or Windows, or run the one-line terminal installer on Linux and macOS.",
  },
  {
    q: "How do I chat with my agent?",
    a: "Open your agent in the browser via Hermes Web, use the native Hermes Desktop app or CLI terminal, or connect your existing messaging apps including Telegram, Discord, Slack, WhatsApp, Signal, and email. Everything shares one agent and one memory.",
  },
  {
    q: "Does my agent keep its data between sessions?",
    a: "Yes. Hermes persists conversations, structured memories, and reusable procedural skills across sessions. You can also back up or sync your local Hermes data directory when moving between machines.",
  },
  {
    q: "What happens when I stop my agent?",
    a: "Stopping an agent never deletes its saved conversations, memories, or skills—start it again anytime to continue where you left off. Tasks requiring an active agent pause while stopped. If a cloud machine's subscription ends, the machine is stopped rather than deleted; pick a plan later to wake the exact same agent.",
  },
] as const;

export const COMPARISON_ROWS = [
  { label: "Price", free: "$0 / mo (no card) · Optional PAYG", plus: "$20 / month", super: "$100 / month", ultra: "$200 / month" },
  { label: "Best for", free: "Trying Hermes on free models", plus: "Everyday personal use", super: "Frequent research & coding", ultra: "Heavy individual use" },
  { label: "Usage allowance", free: "Free tier", plus: "Shared", super: "5× Plus", ultra: "10× Plus" },
  { label: "Pay-as-you-go top-ups", free: "✓", plus: "✓", super: "✓", ultra: "✓" },
  { label: "Models", free: "Free models only", plus: "Free and paid models", super: "Free and paid models", ultra: "Free and paid models" },
  { label: "Hosted tools (search, images, speech, browser)", free: "—", plus: "✓", super: "✓", ultra: "✓" },
  { label: "Cloud hosting (1 agent up to)", free: "—", plus: "4 GB RAM · 25 GB disk", super: "4 GB RAM · 100 GB disk", ultra: "8 GB RAM · 100 GB disk" },
  { label: "Rate limits", free: "Standard", plus: "High", super: "High", ultra: "High" },
] as const;

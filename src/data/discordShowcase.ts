export const discordChannels = [
  {
    category: "welcome & info",
    channels: [
      { id: "welcome", name: "📢 welcome", type: "text", isGated: true },
      { id: "rules", name: "📜 rules", type: "text", isGated: true },
      { id: "announcements", name: "🏆 announcements", type: "text", isGated: true },
    ],
  },
  {
    category: "community",
    channels: [
      { id: "general", name: "🎯 general", type: "text", active: true, isGated: true },
      { id: "signals", name: "📈 signals", type: "text", isGated: true },
      { id: "memes", name: "🎭 memes", type: "text", isGated: true },
      { id: "giveaways", name: "🎁 giveaways", type: "text", isGated: true },
      { id: "results", name: "📊 results", type: "text", isGated: true },
      { id: "questions", name: "❓ questions", type: "text", isGated: true },
      { id: "live-session", name: "🔊 live session", type: "voice", isGated: true },
      { id: "voice-chat", name: "🔊 voice chat", type: "voice", isGated: true },
    ],
  },
  {
    category: "education",
    channels: [
      { id: "platforms", name: "💻 platforms", type: "text", isGated: true },
      { id: "strategy", name: "🎯 strategy", type: "text", isGated: true },
      { id: "psychology", name: "🧠 psychology", type: "text", isGated: true },
      { id: "risk-management", name: "🛡️ risk-management", type: "text", isGated: true },
      { id: "motivation", name: "🔥 motivation", type: "text", isGated: true },
    ],
  },
  {
    category: "content",
    channels: [
      { id: "tiktok", name: "📱 tiktok", type: "text", isGated: true },
      { id: "youtube", name: "📺 youtube", type: "text", isGated: true },
      { id: "instagram", name: "📸 instagram", type: "text", isGated: true },
    ],
  },
];

export const discordMembers = [
  { name: "DTM Trades", role: "owner", status: "online", color: "#e91e63" },
  { name: "Sapphire", role: "bot", status: "online", color: "#38bdf8", isBot: true },
  { name: "SigmaTrades", role: "member", status: "online", color: "#ffffff" },
  { name: "NQFlow", role: "member", status: "online", color: "#ffffff" },
  { name: "TapeReader", role: "member", status: "idle", color: "#ffffff" },
  { name: "NYOpen_NQ", role: "member", status: "online", color: "#ffffff" },
  { name: "DogeTheDoggo", role: "member", status: "dnd", color: "#ffffff" },
  { name: "User_1", role: "member", status: "offline", color: "#ffffff" },
  { name: "User_2", role: "member", status: "offline", color: "#ffffff" },
  { name: "User_3", role: "member", status: "offline", color: "#ffffff" },
];

export const discordMessages = [
  {
    id: 1,
    author: "SigmaTrades",
    time: "10:45 AM",
    content: "Just hit a 3:1 RR on the Gold setup. Thanks for the signal!",
    avatar: "/images/avatars/user1.png",
    reactions: ["👏👏", "🔥"]
  },
  {
    id: 2,
    author: "DTM Trades",
    time: "11:00 AM",
    content: "Check out the latest update on the news strategy. Important for this week's volatility.",
    avatar: "/images/avatars/dtm.png",
    type: "announcement",
    reactions: ["🔥"]
  },
  {
    id: 3,
    author: "NQFlow",
    time: "11:15 AM",
    content: "Is the risk-management module still available for the new batch?",
    avatar: "/images/avatars/user2.png"
  },
  {
    id: 4,
    author: "TapeReader",
    time: "11:30 AM",
    content: "Look at this NQ move.",
    avatar: "/images/avatars/user3.png",
    media: {
      type: "image",
      url: "/discord/nq-chart-1.png"
    },
    reactions: ["🔥"]
  },
  {
    id: 5,
    author: "NYOpen_NQ",
    time: "11:45 AM",
    content: "Another confirmed setup.",
    avatar: "/images/avatars/user4.png",
    media: {
      type: "image",
      url: "/discord/nq-chart-2.png"
    },
    reactions: ["👏👏"]
  },
  {
    id: 6,
    author: "SigmaTrades",
    time: "12:00 PM",
    content: "Recap of the morning session.",
    avatar: "/images/avatars/user1.png",
    media: {
      type: "video",
      url: "/discord/trade-clip.mp4"
    },
    reactions: ["🔥"]
  }
];

export const discordInviteConfig = {
  url: "https://discord.gg/example",
  title: "DTM's trading server",
};

export const announcementContent = {
  note: "Profitable Trader / uncropped certificate requirements note",
  roleCards: [
    { role: "FUNDED TRADER", assignedTo: "@DTM Trades" }
  ]
};

export const strategyResources = [
  {
    title: "PB Trading - ICT / PD-arrays / Rejection Blocks",
    url: "https://www.youtube.com/watch?v=mVS4OSyj0Zg&list=PLVekzd813DFConpsL4vOQu4-jBz3U-K5x"
  }
];

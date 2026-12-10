export type FeatureTab = {
  id: string;
  label: string;
  headline: string;
  description: string;
  bullets: { title: string; body: string }[];
  visual: "timer" | "blocking" | "study" | "insights" | "rooms";
};

export const trustSignals = [
  {
    icon: "wifi-off",
    title: "100% offline core",
    body: "Timer, blocking and stats work with zero internet.",
  },
  {
    icon: "shield-check",
    title: "No Accessibility required",
    body: "Core blocking runs on standard Android APIs.",
  },
  {
    icon: "phone-call",
    title: "Emergency safe list",
    body: "Dialer, emergency calls and settings are never blocked.",
  },
  {
    icon: "eye-off",
    title: "Zero content logging",
    body: "Screen content never leaves your device.",
  },
] as const;

export const problems = [
  {
    icon: "infinity",
    title: "The infinite feed pull",
    problem: "One tap into Shorts and twenty minutes disappear before you notice.",
    solution:
      "Opt-in Shorts and Reels blocking gently steps you back out of short-form video loops — without locking away your entire YouTube or Instagram app.",
  },
  {
    icon: "lock",
    title: "All-or-nothing lockouts",
    problem: "Most blockers punish you for needing your phone in real life.",
    solution:
      "Choose Selective Mode or Strict Focus Mode, set daily minute or launch caps, and keep an unbreakable Safe List plus up to 3 daily 5-minute emergency passes.",
  },
  {
    icon: "bell-off",
    title: "Noisy productivity apps",
    problem: "Streak guilt, confetti and chat pings are their own kind of distraction.",
    solution:
      "Quiet botanical design, forgiving streak freezes, and silent presence-only study rooms with zero text chat distractions.",
  },
] as const;

export const featureTabs: FeatureTab[] = [
  {
    id: "timer",
    label: "Timer",
    headline: "One dial, four timer modes, and task-synced sessions.",
    description:
      "Start in a second, or shape the session around the work in front of you. Every transition is timestamped, so a session survives a crash, a reboot, or an aggressive battery manager.",
    bullets: [
      {
        title: "Pomodoro",
        body: "Classic 25-minute focus blocks with 5-minute breaks between them.",
      },
      {
        title: "Custom duration",
        body: "Quick chips for 25m, 50m, 90m and 100m, or a custom picker from 1 minute up to 12 hours 59 minutes.",
      },
      {
        title: "Open stopwatch",
        body: "Count-up, open-ended deep work for days without a fixed end time.",
      },
      {
        title: "Until chosen time",
        body: "Focus until a target clock time — ideal for study blocks that end at 6:30 pm.",
      },
      {
        title: "Daily tasks",
        body: "Plan tasks with target durations. Tapping play on a task auto-calibrates the timer and records a per-second progress bar.",
      },
      {
        title: "Five built-in soundscapes",
        body: "White noise, gentle rain, deep forest, mountain stream and coffee shop — all generated and played on-device.",
      },
    ],
    visual: "timer",
  },
  {
    id: "blocking",
    label: "Blocking",
    headline: "Firm boundaries when you need them. Always safe in an emergency.",
    description:
      "Block distracting apps during a session, on a recurring schedule, or with always-on rules. You decide how firm the boundary gets — and you always keep a calm way out.",
    bullets: [
      {
        title: "Selective Mode",
        body: "Blocks only the specific apps you choose. Pause and stop stay available when life happens.",
      },
      {
        title: "Strict Focus Mode",
        body: "Locks you into FocusFlow for the whole countdown, with pause and early stop disabled until the target time finishes.",
      },
      {
        title: "Per-app daily caps",
        body: "Daily time limits from 1 to 1,440 minutes and launch caps from 1 to 999 opens, with a gentle 5-minute near-limit warning.",
      },
      {
        title: "Calm blocker screen",
        body: "A soothing overlay with the blocked app icon, the exact block reason, a live countdown, Back to Focus, Not Now, and a 5-minute emergency pass.",
      },
      {
        title: "Unbreakable Safe List",
        body: "Dialer, emergency calling, system settings, your launcher, FocusFlow itself, and essential apps you mark can never be blocked.",
      },
      {
        title: "Three passes a day",
        body: "Emergency passes are capped at three per day so the boundary still means something — and never paywalled.",
      },
    ],
    visual: "blocking",
  },
  {
    id: "study",
    label: "Study Mode",
    headline: "Keep the educational videos. Skip the endless scroll.",
    description:
      "Shorts and Reels blocking is optional and strictly scoped. It detects a short-form container, sends a gentle system Back action, and leaves your search, subscriptions and DMs exactly as they were.",
    bullets: [
      {
        title: "Shorts & Reels blocker",
        body: "Uses an optional Accessibility signal only to detect Shorts and Reels containers, then triggers a standard Back action. Run it always or only during focus sessions.",
      },
      {
        title: "YouTube Study Mode",
        body: "Permit only the educational channels you allowlist while blocking distracting non-study videos.",
      },
      {
        title: "Fail-safe controls",
        body: "Strict Mode (fail-closed) blocks playback whenever a channel name cannot be verified, and a cloud-managed kill switch handles third-party layout changes.",
      },
      {
        title: "Ephemeral inspection",
        body: "Channel names are checked in memory for that single decision and immediately discarded. No browsing history, no keystrokes, ever.",
      },
      {
        title: "Advanced Protection friendly",
        body: "If Android 16 or 17 blocks accessibility access, core app blocking keeps working and the site explains exactly what changed.",
      },
      {
        title: "Two packages, nothing else",
        body: "com.google.android.youtube and com.instagram.android. No other app is ever inspected.",
      },
    ],
    visual: "study",
  },
  {
    id: "insights",
    label: "Insights",
    headline: "See where your hours go — kept private on your phone.",
    description:
      "Android Usage Stats are processed locally and stored in a local database. Your raw app history is never uploaded, sold, or shared.",
    bullets: [
      {
        title: "Day, week and month views",
        body: "Paginate any period, compare total focus with the previous period, and track a weekly goal you set between 10 and 30 hours.",
      },
      {
        title: "Focus vs daily goal chart",
        body: "Hourly bars for a day, Monday to Sunday for a week, weekly totals for a month — with an amber dashed daily goal line.",
      },
      {
        title: "2×2 highlights grid",
        body: "Best day, peak two-hour focus window, average session length, and goal days met alongside your active streak.",
      },
      {
        title: "Top apps and pickups",
        body: "Total screen time, unlock count, and your five most-used apps with usage bars and Safe List indicators.",
      },
      {
        title: "Local by architecture",
        body: "Screen time and launch counts are computed on-device from Android Usage Stats. There is no upload path for raw app history.",
      },
      {
        title: "Permission health monitor",
        body: "A quiet in-app check tells you if a permission was revoked or an OEM battery manager is threatening session reliability.",
      },
    ],
    visual: "insights",
  },
  {
    id: "rooms",
    label: "Rooms",
    headline: "Accountability without noise. Growth without pressure.",
    description:
      "Sit alongside other people who are also focusing. Presence is the whole point — there is no chat to fall into.",
    bullets: [
      {
        title: "Live focus rooms",
        body: "Host or join public rooms, or passcode-protected private rooms tagged by subject. Participant presence shows who is focusing alongside you.",
      },
      {
        title: "Zero text chat",
        body: "Rooms are presence-only by design. There is no message box, no reactions feed, and no way to turn a study room into a group chat.",
      },
      {
        title: "Incognito mode",
        body: "Appear offline whenever you prefer solo quiet focus, while still earning your own progress.",
      },
      {
        title: "Buddies and weekly leaderboards",
        body: "Connect with study buddies using invite codes and compare global or friends-only weekly focus standings.",
      },
      {
        title: "Botanical level progression",
        body: "Earn 1 XP per completed focus minute (minimum 5 minutes) and grow every 1,000 XP: Seed, Sprout, Sapling, Tree, Forest, Elder Tree.",
      },
      {
        title: "Streak protection",
        body: "Forgiving streak tracking with freezes, built around encouragement rather than a punitive reset.",
      },
    ],
    visual: "rooms",
  },
];

export const quotes = [
  "A focused mind can achieve anything.",
  "Small daily disciplines lead to massive long-term results.",
  "Deep work is the superpower of the modern age.",
  "Your focus determines your reality.",
  "Energy flows where attention goes.",
  "Simplicity is the prerequisite for focus.",
  "Great acts are made up of small daily efforts.",
] as const;

export const freeFeatures = [
  "Four focus timer modes and daily tasks",
  "App blocking, schedules, daily limits and Strict Focus Mode",
  "Unbreakable Safe List and 3 daily 5-minute emergency passes",
  "Local Day / Week / Month usage stats",
  "Permission health monitor",
  "Optional Shorts & Reels blocking and YouTube Study Mode",
  "Offline-first mode with optional anonymous guest start",
];

export const proFeatures = [
  "Extended multi-rule and custom limit configurations",
  "Advanced long-term analytics with deeper breakdowns",
  "Additional focus rooms plus custom themes and soundscapes",
  "Enhanced cloud backup and restore",
];

export const permissions = [
  {
    icon: "bar-chart",
    title: "Usage Access",
    badge: "Essential for stats & blocking",
    what: "Lets FocusFlow see which app is in the foreground and measure screen time.",
    why: "Required to detect the app you are using so blocking and local usage stats can work.",
    never:
      "Raw usage events and per-app screen time stay in the on-device database. They are never uploaded.",
  },
  {
    icon: "layers",
    title: "Display over other apps",
    badge: "Essential for the blocker",
    what: "Shows the calm blocker screen above a restricted app when a limit is reached.",
    why: "Needed so the blocker appears as a system overlay instead of launching disruptive background windows.",
    never:
      "The overlay shows only the blocked app icon, the block reason and your session countdown. It never captures screen content.",
  },
  {
    icon: "bell",
    title: "Notifications",
    badge: "Recommended",
    what: "Powers live timer controls in your notification shade: pause, resume and finish.",
    why: "Keeps a running session controllable without reopening the app, and supports optional session reminders.",
    never:
      "Notification content is generated locally. It is never used for advertising or shared with third parties.",
  },
  {
    icon: "battery-charging",
    title: "Battery optimization exemption",
    badge: "Recommended",
    what: "Asks Android to leave FocusFlow running when the screen is off.",
    why: "Many manufacturers aggressively sleep background services. The exemption keeps 25–90 minute sessions reliable.",
    never:
      "This permission does not grant access to any personal data. It only affects how Android schedules the app's background work.",
  },
  {
    icon: "accessibility",
    title: "Accessibility service",
    badge: "Strictly optional",
    what: "Detects Shorts and Reels containers and verifies YouTube channel names during Study Mode.",
    why: "Only used if you turn on Shorts/Reels blocking or YouTube Study Mode. It performs standard Back navigation and nothing else.",
    never:
      "Scoped to YouTube and Instagram only. It never reads messages, keystrokes, passwords or private content, and is not designated as an accessibility tool.",
  },
] as const;

export const oemGuides = [
  {
    id: "samsung",
    label: "Samsung",
    intro: "One UI sleeps unused apps more aggressively than stock Android.",
    steps: [
      "Open Settings → Battery and device care → Battery → Background usage limits.",
      "Make sure FocusFlow is not listed under Sleeping apps or Deep sleeping apps. Remove it if it is.",
      "Go to Settings → Apps → FocusFlow → Battery and choose Unrestricted.",
      "In Recents, open the FocusFlow card menu and tap Keep open if your device offers it.",
    ],
    note: "Also check Settings → Battery → More battery settings and turn off Adaptive battery if sessions still stop.",
  },
  {
    id: "xiaomi",
    label: "Xiaomi / Redmi / Poco",
    intro: "MIUI and HyperOS gate background work behind three separate switches.",
    steps: [
      "Open the Security app → Permissions → Autostart and enable FocusFlow.",
      "Go to Settings → Battery & performance → App battery saver → FocusFlow → No restrictions.",
      "Open Recents, long-press the FocusFlow card and tap the lock icon to keep it in memory.",
      "In Settings → Apps → Manage apps → FocusFlow, allow background activity.",
    ],
    note: "After a system update, MIUI can reset autostart permissions. Re-check this screen if sessions stop overnight.",
  },
  {
    id: "oneplus",
    label: "OnePlus / OPPO / Realme",
    intro: "ColorOS and OxygenOS ship with aggressive app-launch management.",
    steps: [
      "Open Settings → Battery → Battery optimization → FocusFlow → Don't optimize.",
      "Go to Settings → Battery → App launch (or App management) → FocusFlow.",
      "Turn off Smart background management and enable Allow auto-launch, Allow secondary launch and Allow background activity.",
      "In Recents, lock the FocusFlow card so the system does not clear it.",
    ],
    note: "Labels vary slightly between ColorOS versions. Look for App launch or Auto-launch under Battery settings.",
  },
  {
    id: "huawei",
    label: "Huawei / Honor",
    intro: "EMUI and MagicOS require manual launch management for timers.",
    steps: [
      "Open Settings → Battery → App launch → FocusFlow.",
      "Switch Manage automatically off, then enable Auto-launch, Secondary launch and Run in background.",
      "Go to Settings → Apps → FocusFlow → Battery and allow background activity.",
      "In Recents, swipe down on the FocusFlow card and tap the lock icon.",
    ],
    note: "On Honor devices the menu may be called Startup manager instead of App launch.",
  },
  {
    id: "pixel",
    label: "Pixel / Stock Android",
    intro: "Stock Android is the most predictable, with one adaptive battery check.",
    steps: [
      "Open Settings → Apps → FocusFlow → Battery and select Unrestricted.",
      "Go to Settings → Battery → Battery optimization and confirm FocusFlow is not optimized.",
      "Optional: turn off Adaptive battery for tighter timing if you notice delayed session ends.",
      "Keep notification access enabled so live timer controls stay available.",
    ],
    note: "Stock Android needs no autostart configuration. If a session stops, check that battery saver is not enabled.",
  },
] as const;

export const faqs = [
  {
    question: "Does FocusFlow work without an internet connection?",
    answer:
      "Yes. The focus timer, app blocking, daily limits, tasks and usage stats are offline-first and stored locally on your device. Internet is only needed for Google Sign-In, cloud backup, Focus Rooms and Leaderboards.",
  },
  {
    question: "Do I have to grant Accessibility permission to use FocusFlow?",
    answer:
      "No. Core focus timers, app blocking, daily time and launch limits, schedules and screen-time statistics all work using standard Android permissions with zero Accessibility access. Accessibility is strictly optional, used only for blocking Shorts and Reels inside YouTube and Instagram and for running YouTube Study Mode.",
  },
  {
    question: "Can FocusFlow block emergency calls or system settings?",
    answer:
      "Never. Phone dialers, emergency calling, system settings, your default launcher, FocusFlow itself and any essential apps you mark are permanently protected on an unbreakable Safe List.",
  },
  {
    question: "What if I genuinely need a blocked app during a session?",
    answer:
      "Unless you intentionally locked the timer with Strict Focus Mode, you can tap Not Now or use one of your three daily 5-minute emergency passes right from the blocker screen. Safety features are never behind a paywall.",
  },
  {
    question: "Does FocusFlow read my messages, passwords, or screen content?",
    answer:
      "Never. FocusFlow does not log keystrokes, read private messages or transmit screen content. When Study Mode is active, it checks only the YouTube channel name in memory for that split second and immediately discards it.",
  },
  {
    question: "Why does FocusFlow need a battery optimization exemption on Samsung or Xiaomi phones?",
    answer:
      "Many Android manufacturers aggressively sleep background services. Exempting FocusFlow ensures your focus timer and blocker keep running reliably during 25–90 minute sessions, even when the screen is off.",
  },
  {
    question: "Can I try FocusFlow without creating an account?",
    answer:
      "Yes. You can start immediately in Guest or Anonymous mode and optionally link a Google account later without losing your local history.",
  },
  {
    question: "How do I export or delete my data?",
    answer:
      "You can export your sessions, tags and tasks as JSON directly from Profile → Help & Account Settings, or permanently delete your account and cloud data either inside the app or through the web deletion page.",
  },
] as const;

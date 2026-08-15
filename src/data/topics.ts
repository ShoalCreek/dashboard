export interface Topic {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  accent: string;
  prompts: string[];
}

export const topics: Topic[] = [
  {
    id: "team-building",
    title: "Team Building",
    tagline: "Exercises to strengthen trust and collaboration",
    description:
      "A rotating set of exercises to open a meeting, a retreat, or a 1:1 with something that builds trust and connection across the team.",
    icon: "🤝",
    accent: "amber",
    prompts: [
      "Two Truths and a Lie: each person shares two true facts and one false one about themselves — the team guesses the lie.",
      "Appreciation round: go around the room and have each person name one thing they appreciate about the person to their left.",
      "Human knot: stand in a circle, grab two different hands across the circle, and untangle without letting go.",
      "Back-to-back drawing: one person describes a shape, the other draws it without seeing it — compare results.",
      "Personal user manual: each teammate writes a one-page 'how to work with me' and shares it with the group.",
      "Minefield walk: pair up, one blindfolded, and guide them through an obstacle course using only verbal instructions.",
    ],
  },
  {
    id: "self-reflection",
    title: "Self-Reflection for the Leader",
    tagline: "Pause and check in with yourself",
    description:
      "Structured prompts to help a leader step back, notice patterns, and grow — not just manage the day-to-day.",
    icon: "🪞",
    accent: "violet",
    prompts: [
      "What decision this week am I most proud of, and why?",
      "What decision this week would I make differently with more time or information?",
      "Where did I react instead of respond, and what triggered it?",
      "Whose voice on the team have I not heard from lately?",
      "What am I avoiding right now because it's uncomfortable, not because it's unimportant?",
      "What's one piece of feedback I've received that I still haven't acted on?",
      "Am I modeling the behavior I expect from my team?",
    ],
  },
  {
    id: "motivation",
    title: "Motivation",
    tagline: "Keep energy and purpose high",
    description:
      "Ideas and prompts for reconnecting the team — and yourself — to purpose, momentum, and what makes the work matter.",
    icon: "🔥",
    accent: "orange",
    prompts: [
      "Share a recent win, however small, at the start of your next team meeting.",
      "Ask each person what part of their work energizes them most right now.",
      "Connect this quarter's goals back to the team's larger mission in one sentence.",
      "Identify one task that's draining morale and either fix it, delegate it, or kill it.",
      "Celebrate effort, not just outcomes — call out someone who took a smart risk.",
      "Ask: 'What would make this project more fun without lowering the bar?'",
    ],
  },
  {
    id: "bias",
    title: "Bias",
    tagline: "Notice blind spots before they shape decisions",
    description:
      "Prompts to help surface unconscious bias in hiring, feedback, delegation, and everyday decisions.",
    icon: "⚖️",
    accent: "rose",
    prompts: [
      "Who am I consistently giving the benefit of the doubt to — and who am I not?",
      "When reviewing candidates or promotions, am I comparing people to a consistent bar, or to each other?",
      "Whose ideas in meetings get built on, and whose get repeated back by someone else before they're credited?",
      "Am I assigning stretch opportunities based on potential, or based on who reminds me of myself?",
      "Would my feedback to this person change if their identity or background were different?",
      "What assumption am I making about someone that I haven't actually verified?",
    ],
  },
  {
    id: "feedback",
    title: "Feedback",
    tagline: "Give and receive it well",
    description:
      "Frameworks and prompts for delivering feedback that lands, and staying open to feedback about yourself.",
    icon: "💬",
    accent: "sky",
    prompts: [
      "Situation → Behavior → Impact: describe the specific situation, the observed behavior, and its impact.",
      "Is this feedback something the person can actually act on?",
      "Have I given this person more positive feedback than corrective, or is it lopsided?",
      "Am I delivering this feedback promptly, or letting it get stale?",
      "When did I last ask a direct report 'what could I be doing better as your manager?'",
      "Did I check for understanding, not just agreement, after giving feedback?",
    ],
  },
  {
    id: "guidance",
    title: "Guidance",
    tagline: "Coach without taking over",
    description:
      "Prompts for mentoring and coaching conversations that build capability instead of creating dependency.",
    icon: "🧭",
    accent: "teal",
    prompts: [
      "Am I giving answers when I could be asking questions instead?",
      "What does this person already know that they're not giving themselves credit for?",
      "What's the smallest next step I can point them toward, rather than solving it for them?",
      "Who on the team could use a stretch assignment with my support as a safety net?",
      "When did I last ask someone about their long-term career goals, not just this quarter's work?",
      "Am I available for guidance, or am I quietly a bottleneck?",
    ],
  },
  {
    id: "check-in",
    title: "Check-in",
    tagline: "Simple prompts for 1:1s and team pulse checks",
    description:
      "A lightweight set of questions to use in 1:1s or async check-ins to genuinely gauge how people are doing.",
    icon: "✅",
    accent: "emerald",
    prompts: [
      "On a scale of 1-5, how are your energy levels this week?",
      "What's one thing that would make this week easier?",
      "Is there anything blocking you that I don't know about?",
      "What's something you're proud of since we last talked?",
      "How do you feel about your workload right now — too much, too little, about right?",
      "Is there anything on your mind outside of work that's affecting how you're showing up?",
    ],
  },
  {
    id: "goal-setting",
    title: "Goal Setting",
    tagline: "Set goals that actually get pursued",
    description:
      "Structured prompts for setting and reviewing goals, individually and as a team.",
    icon: "🎯",
    accent: "indigo",
    prompts: [
      "Is this goal specific enough that two people would agree on whether it was met?",
      "What's the one metric that would tell us this goal is on track?",
      "What could get in the way of this goal, and what's the plan if it does?",
      "Does this goal ladder up to a team or company priority?",
      "When is the next checkpoint to review progress on this goal?",
      "Is this goal still the right one, or has the context changed?",
    ],
  },
  {
    id: "innovation",
    title: "Innovation",
    tagline: "Make space for new ideas",
    description:
      "Prompts and exercises for creating room to experiment, question assumptions, and try new approaches.",
    icon: "💡",
    accent: "fuchsia",
    prompts: [
      "What's a rule or process here that exists 'because we've always done it that way'?",
      "If we had to cut this process's time in half, what would we change?",
      "What idea did someone pitch recently that got dismissed too quickly?",
      "What would we build if we assumed it couldn't fail?",
      "Where are we optimizing for safety when the moment calls for a bet?",
      "What's one small experiment we could run this week instead of debating in a meeting?",
    ],
  },
];

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export const defaultLinks: LinkItem[] = [
  {
    id: "default-1",
    label: "Radical Candor — Kim Scott",
    url: "https://www.radicalcandor.com/",
  },
  {
    id: "default-2",
    label: "First Round Review — Leadership essays",
    url: "https://review.firstround.com/",
  },
  {
    id: "default-3",
    label: "Harvard Business Review",
    url: "https://hbr.org/",
  },
];

export const landingPageContent = {
  hero: {
    eyebrow: "Early access",
    headline: {
      before: "An ",
      accent: "outgrid",
      after: " for whatever you're building",
    },
    subtitle:
      "Bring your ideas, your team, and your tools together in one space to make what's next.",
    primaryAction: "Start building free",
    secondaryAction: "see how it works",
    videoLabel: "Outgrid product preview",
  },
  audience: {
    label: "For the people building what's next",
    groups: ["Product teams", "Founders", "Solo builders", "Agencies", "Consultants"],
  },
  features: {
    eyebrow: "One connected workspace",
    title: "One agent, one workspace, your whole team",
    rows: [
      {
        id: "canvas",
        title: "Canvas",
        icon: "workflow",
        description:
          "An infinite whiteboard where the agent draws flowcharts, ERDs, architecture diagrams and org charts shape by shape, and edits them in place when you ask.",
        bullets: [
          "Flowcharts, ERDs, architecture diagrams, and org charts",
          "Built shape by shape, so every element stays editable",
          "Ask for changes and the agent edits the diagram in place",
        ],
        mock: {
          kind: "flowchart",
          windowTitle: "Untitled canvas",
          nodes: ["Customer request", "Map the system", "Review together"],
        },
      },
      {
        id: "docs",
        title: "Docs",
        icon: "document",
        description:
          "A block editor where the agent turns a diagram into a written spec, and rewrites or summarizes sections on command.",
        bullets: [
          "Turn a canvas into a clear written spec",
          "Rewrite selected sections without losing context",
          "Summarize long docs on command",
        ],
        mock: {
          kind: "document",
          windowTitle: "Product spec",
          draftStatus: "Draft",
          documentTitle: "Workspace architecture",
          sections: ["Overview", "System boundaries", "Data model"],
        },
      },
      {
        id: "team",
        title: "Team board",
        icon: "board",
        description:
          "A kanban board of every workspace in your org, with live cursors so teammates can jump in together.",
        bullets: [
          "See every workspace across your organization",
          "Track work in one shared kanban view",
          "Jump in together with live cursors",
        ],
        mock: {
          kind: "kanban",
          windowTitle: "Product team",
          cursorLabel: "Teammate cursor",
          columns: [
            { title: "To do", cards: ["Map onboarding", "Review ERD"] },
            { title: "In progress", cards: ["Draft launch spec", "Sync with design"] },
            { title: "Done", cards: ["Set up workspace"] },
          ],
        },
      },
    ],
  },
  howItWorks: {
    eyebrow: "A clear path from idea to shared work",
    title: "From first thought to work in motion",
    steps: [
      {
        number: "01",
        title: "Describe it",
        description: "Start with what you want to figure out. Describe the goal in your own words.",
      },
      {
        number: "02",
        title: "Watch the agent draw",
        description: "Watch your agent turn the prompt into an editable canvas, shape by shape.",
      },
      {
        number: "03",
        title: "Keep iterating together",
        description: "Ask for changes, turn the diagram into a spec, and bring your team along.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    title: " Start free, upgrade when it clicks",
    placeholder: "Coming soon",
    description: "Plans and pricing will be announced soon.",
  },
  closing: {
    eyebrow: "Ready when you are",
    title: "Bring an idea. Leave with a way forward.",
    description: "Build your first canvas with the agent and your team.",
    action: "Start building free",
    mascotAlt: "Outgrid mascot",
  },
  footer: "Made with 💗 by Veldurthi Siddhartha",
} as const
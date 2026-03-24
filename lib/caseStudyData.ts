export interface CaseStudyBlock {
  sectionLabel?: string   // "CONTEXT", "PROCESS", "OUTCOME"
  subLabel?: string       // "Context 1.1 – problem overview"
  heading?: string
  body: string
  media?: string          // image URL
  highlight?: boolean     // renders as a hero highlight callout
}

export interface CaseStudy {
  projectId: string
  title: string
  cover?: string       // hero thumbnail URL
  role?: string        // e.g. "Lead Product Designer"
  duration?: string    // e.g. "8 Weeks"
  year?: string        // e.g. "Q3 2023"
  status?: string      // e.g. "Shipped" | "In Beta" | "Live" | "Alpha"
  tags?: string[]      // e.g. ["Product Design", "Motion"]
  blocks: CaseStudyBlock[]
}

export const caseStudies: CaseStudy[] = [
  {
    projectId: 'p1',
    title: 'AMD Software Overlay Rework',
    cover: '/images/AMDThumbnailTop.jpg',
    role: 'UX/UI Design Intern',
    duration: 'May – Dec 2025',
    year: '2025',
    tags: ['Product Design', 'UX Research', 'Interaction Design'],
    blocks: [
      {
        sectionLabel: 'OVERVIEW',
        heading: 'Reshaping system controls for a smart experience.',
        body: 'AMD Software is a widely used native desktop application for performance tuning, graphics management, and driver updates. Throughout my internship at AMD, I contributed to the redesign initiative focusing on creating a cleaner, more accessible, and more personalized experience — working closely with designers, product managers, and engineers to refine interaction patterns and prototype a more intuitive interface.',
        media: '',
      },
      {
        highlight: true,
        heading: 'Improved discoverability through contextual AI prioritization.',
        body: 'Improved discoverability of key features and system insights through contextual prioritization in an AI-assisted overlay.',
      },
      {
        sectionLabel: 'CONTEXT',
        heading: 'A new direction for AMD Software.',
        body: 'After years without a major UI refresh, AMD Software began to show its age. User feedback highlighted growing frustrations with usability and visual clarity. Instead of addressing these issues through small, isolated updates, the team committed to a full-scale redesign to align the software with modern UX standards.',
        media: '',
      },
      {
        sectionLabel: 'PROBLEM SPACE',
        heading: 'Reducing friction between quick actions and deep controls.',
        body: 'AMD Software offers powerful tools for both casual and advanced users, but accessing them often requires navigating dense layouts and technical settings. During active use, this creates unnecessary friction — especially when users need to make quick adjustments without breaking focus.',
        media: '',
      },
      {
        subLabel: 'How might we…',
        heading: 'Surface the right level of control at the right moment, without compromising depth or flexibility?',
        body: 'To uncover the root causes of user friction, the team conducted moderated usability sessions with 6 users to observe how they navigated critical system settings and completed high-frequency tasks.',
        media: '',
      },
      {
        subLabel: 'Pain points 1.1 — navigation challenges',
        heading: 'Difficulty accessing key features.',
        body: 'The sessions revealed inefficient navigation flows, with users moving through multiple panels before reaching common settings and struggling to determine the correct path forward.',
        media: '',
      },
      {
        subLabel: 'Pain points 1.2 — technical language',
        heading: 'Heavy use of technical language.',
        body: 'Users had trouble understanding certain features. Many settings used technical terminology or required knowledge that casual users didn\'t have, making it hard to know what each option did or how it would affect their system.',
        media: '',
      },
      {
        subLabel: 'Pain points 1.3 — information density',
        heading: 'Overwhelming information density.',
        body: 'Many screens present too much information at once. Charts, toggles, metrics, and settings compete for attention, making it difficult for users to quickly identify what matters most — especially for casual users.',
        media: '',
      },
      {
        sectionLabel: 'PROJECT GOALS',
        heading: 'Defining a clearer interaction model.',
        body: 'To move away from information-heavy interfaces and reduce cognitive overload, we restructured the experience into two intentional layers: an Overlay View (lightweight, quick in-context access to system information and controls) and a Full View (comprehensive access to advanced settings). This case study focuses on the Overlay View portion.',
        media: '',
      },
      {
        sectionLabel: 'HIGH-LEVEL AUDIT',
        heading: 'Metrics without action.',
        body: 'The project began with a comprehensive audit of the existing overlay experience. I found that it primarily functioned as a passive dashboard — surfacing hardware usage clearly but stopping short of enabling meaningful action.',
        media: '',
      },
      {
        subLabel: 'Audit 1.2 — AMD Chat integration',
        heading: 'Turning metrics into meaningful action.',
        body: 'Following the audit, it became clear that the overlay needed to evolve from a passive display into an actionable surface. The team explored how the existing AI chatbot could become a natural part of the Overlay View rather than a separate feature — embedded into the core interaction so guidance appears in context.',
        media: '',
      },
      {
        sectionLabel: 'INITIAL EXPLORATION',
        heading: 'The common multi-message chatbot.',
        body: 'The first concept introduced a traditional multi-message chatbot within the Overlay View. Users could engage in threaded conversations and refine requests over time. While familiar, the interface quickly became visually dense and required users to manage chat history in a space meant for quick interactions.',
        media: '',
      },
      {
        subLabel: 'Key insight',
        heading: 'Chat format added cognitive load and slowed the path from question to action.',
        body: 'The overlay is designed for fast, in-the-moment adjustments, not extended conversations. The threaded chat format conflicted with the overlay\'s core purpose.',
        media: '',
      },
      {
        sectionLabel: 'RETHINKING THE MODEL',
        heading: 'From conversation to actionable output.',
        body: 'The experience shifted to a single-response model that delivers structured, outcome-focused outputs. Instead of continuing a thread, responses can transform into pinnable widgets — allowing users to take immediate action. This reframed AI from a conversational layer into an actionable system layer.',
        media: '',
      },
      {
        subLabel: 'AMD Chat rework 1.2 — widget output',
        heading: 'Introducing the "pinnable widget" as an output.',
        body: 'I designed the assistant to adapt its responses based on user intent. For explanations or recommendations, it provides concise text outputs. When a user requests a specific feature, the assistant generates a pinnable widget instead — turning guidance into an actionable and persistent control within the Overlay View.',
        media: '',
      },
      {
        sectionLabel: 'WIDGETS PANEL',
        heading: 'Keeping what matters within reach.',
        body: 'To support the pinning interaction, I introduced a dedicated widgets panel within the overlay. This panel allows pinned controls to remain persistently accessible each time the overlay is opened, ensuring important information and actions are available without interrupting the overall experience.',
        media: '',
      },
      {
        subLabel: 'Widgets panel 1.2 — manual customization',
        heading: 'User-controlled customization.',
        body: 'Beyond pinning chat outputs, I designed the overlay to let users add widgets manually — giving them the flexibility to tailor the experience to their own needs rather than relying only on AI suggestions.',
        media: '',
      },
      {
        subLabel: 'Widgets panel 1.3 — collapsible',
        heading: 'Collapsible panel.',
        body: 'The widget panel is collapsible, allowing users to hide or reveal their widgets depending on what they\'re doing. This keeps the overlay flexible and prevents it from feeling cluttered.',
        media: '',
      },
      {
        sectionLabel: 'OVERALL STRUCTURE',
        heading: 'Structuring the overlay experience.',
        body: 'To preserve familiar scanning patterns and maintain consistency with the current overlay layout, key system information stays on the right where pinnable widgets live as persistent controls. The center becomes the space for contextual actions, with AMD Chat serving as the primary interaction point.',
        media: '',
      },
      {
        sectionLabel: 'KEY FEATURES',
        heading: 'Supporting high-frequency tasks.',
        body: 'The Overlay View needed to support key high-frequency features: screen recording is now surfaced directly via AMD Chat or keyboard shortcut without navigating the full application — previously buried across multiple panels. An in-game widget with simplified slider controls enables one-click performance adjustments without manually tweaking multiple parameters.',
        media: '',
      },
      {
        sectionLabel: 'USABILITY TESTING',
        heading: 'Getting feedback from others.',
        body: 'While the backend foundation of the overlay view is underway, the team is also testing the design with internal users and beta testers. Most test cases were already defined and covered prior to my departure at the end of my internship term.',
        media: '',
      },
      {
        sectionLabel: 'RETROSPECTIVE',
        heading: 'What I learned.',
        body: 'Alignment with PM is key — our ability to move quickly came from staying closely aligned with the product manager throughout ideation. And not everyone is a tech wizard: always put yourself in the boots of casual users, because not everyone has the same level of technical knowledge or patience when navigating complex software.',
        media: '',
      },
    ],
  },
  {
    projectId: 'p2',
    title: 'AMD Software Design System',
    cover: '/images/AMDThumbnailDS.jpg',
    role: 'Design System Designer',
    duration: 'May – Oct 2025',
    year: '2025',
    tags: ['Design Systems', 'Component Library', 'Tokenization'],
    blocks: [
      {
        sectionLabel: 'OVERVIEW',
        heading: 'Creating a scalable design foundation for AMD Software.',
        body: 'During my internship with AMD\'s User Experience team, I helped shape the design system that unifies the look, feel, and behavior of AMD\'s digital products. From designing interactive prototypes to refining component behaviors and documenting patterns, I worked to create a system that empowers designers and developers to build cohesive experiences with clarity and efficiency.',
        media: '/images/DSHighlight.png',
      },
      {
        body: '',
        media: '/images/SearchBarVariant.png',
      },
      {
        body: '',
        media: '/images/ApplyFoundationalDesignTokens.png',
      },
      {
        sectionLabel: 'CONTEXT',
        heading: 'Laying the groundwork for change.',
        body: 'When I first joined the team, there wasn\'t a proper design system in place. Designers organized files in different ways, assets were scattered across projects, and the product often felt like it was assembled piece by piece rather than guided by a shared structure.',
        media: '',
      },
      {
        subLabel: 'Context 1.2 — a new fresh start',
        heading: 'Turning a transition into opportunity.',
        body: 'At the same time, the team was preparing for a complete redesign of the software. Without a consistent system, scaling the redesign would be difficult — but it also created an opportunity to rethink how components, styles, and assets were organized so the new interface could be built on a stronger foundation.',
        media: '',
      },
      {
        sectionLabel: 'GOAL',
        heading: 'Defining what the design system needed to support.',
        body: 'With a clear direction established, I outlined several goals: establish a unified design foundation that organizes assets and standardizes components; improve design-to-development handover efficiency with a scalable system; and build a future-focused system that serves as the foundation for the upcoming AMD Software rework.',
        media: '',
      },
      {
        sectionLabel: 'HIGH-LEVEL AUDIT',
        heading: 'Before creating, understand the real problem.',
        body: 'Before diving into new assets, I wanted to make sure we were solving the right problem at the foundation level.',
        media: '',
      },
      {
        subLabel: 'Lessons 1.1 — color mismatch',
        heading: 'Color mismatch.',
        body: 'I discovered major inconsistencies in how colors were used across the product. Without clear guidelines, teams applied colors differently depending on their interpretation — leading to unclear states, mismatched styles, and a lack of visual hierarchy.',
        media: '',
      },
      {
        subLabel: 'Lessons 1.2 — styling gaps',
        heading: 'Styling gaps.',
        body: 'I also found significant inconsistencies in component styling. Different screens used different sizes, corner radiuses, spacings, and even interaction states for the same UI elements like buttons.',
        media: '',
      },
      {
        sectionLabel: 'DESIGN FOUNDATIONS',
        heading: 'Building a more intentional, system-driven solution.',
        body: 'Instead of patching these inconsistencies one by one, I stepped back to understand the deeper pattern behind them. This shift in perspective allowed me to focus on building a more intentional, system-driven solution.',
        media: '',
      },
      {
        subLabel: 'Updates 1.1 — primitive tokens',
        heading: 'The push for a better color foundation.',
        body: 'To keep the design system flexible, I defined primitive tokens as the base color palette and used semantic tokens to apply those colors throughout components. This allowed components to rely on intent-driven values rather than fixed hex codes.',
        media: '',
      },
      {
        subLabel: 'Update 1.2 — semantic tokens',
        heading: 'Mapping primitives to purpose.',
        body: 'Once the primitives were set, I mapped them to semantic tokens named by purpose or state. This ensured components always referenced meaningful, role-based tokens — making updates much smoother and more consistent.',
        media: '',
      },
      {
        subLabel: 'Update 1.3 — spacing & radius tokens',
        heading: 'A proper spacing & radius system.',
        body: 'To bring consistency to layouts, I introduced numeric tokens for spacing and radius based on a structured 4-point scale. By defining a predictable set of tokens, layout decisions became clearer and adjustments were safer to make.',
        media: '',
      },
      {
        subLabel: 'Update 1.4 — streamlined text styles',
        heading: 'Streamlined text styling.',
        body: 'Text styles were inconsistent across different parts of the product, with each feature using its own font sizes and line heights. I simplified this by consolidating everything into a single, structured typography scale with clear header and body levels.',
        media: '',
      },
      {
        sectionLabel: 'BUILDING COMPONENTS',
        heading: 'Identifying and dissecting common components.',
        body: 'As we explored different design styles, I started building foundational components beginning with essentials like buttons. As designs received stakeholder approval, I gradually expanded the system to include additional UI patterns.',
        media: '',
      },
      {
        subLabel: 'Building 2.2 — proper color structure',
        heading: 'Applying proper color structure.',
        body: 'With pre-defined color tokens, I could easily assign colors to components according to their semantic role. This not only sped up the design process but also ensured consistency across the system.',
        media: '',
      },
      {
        subLabel: 'Building 2.3 — applying design tokens',
        heading: 'Applying foundational design tokens.',
        body: 'Foundational design tokens define core properties such as spacing, radius, and typography. By applying these tokens consistently across components, designers can maintain visual consistency while making updates easier to scale.',
        media: '',
      },
      {
        subLabel: 'Building 2.4 — slot method',
        heading: 'Supporting multiple variants with the slot method.',
        body: 'Instead of creating endless variants that would complicate the system, I chose to use the slot method. By treating slots as flexible placeholders, components could adapt their content while still maintaining a consistent and polished appearance.',
        media: '',
      },
      {
        sectionLabel: 'DOCUMENTATION',
        heading: 'Reducing communication gaps between designers and developers.',
        body: 'To solve back-and-forth communication between design and development, I created guidelines that outline each component\'s behavior and variants so designers and developers know exactly how things should work — without the guesswork.',
        media: '',
      },
      {
        sectionLabel: 'IMPACT',
        heading: 'Consistent & maintainable mockups.',
        body: 'Once we started using system assets, things just felt more consistent. Colors were unified and the number of random hex codes dropped significantly. Mockups became much easier to maintain — updates could be applied quickly and carried across all designs without extra work.',
        media: '',
      },
      {
        subLabel: 'Impact 1.3 — consistent radius & spacing',
        heading: 'No more guesswork.',
        body: 'With pre-defined values, designers no longer have to guess spacing and radius values. It\'s as easy as picking from a set menu — speeding up decision-making and giving every screen a cohesive rhythm and flow.',
        media: '',
      },
      {
        sectionLabel: 'NEXT STEPS',
        heading: 'Proposing documentation using Supernova.',
        body: 'The next step is to create documentation in Supernova, transforming the design system from static Figma files into a living, developer-ready source of truth. Supernova automatically syncs design tokens, components, and guidelines while generating platform-specific code and versioned documentation — with an AI assistant for internal team members.',
        media: '',
      },
      {
        sectionLabel: 'RETROSPECTIVE',
        heading: 'What I learned.',
        body: 'Take initiative — spot opportunities, propose solutions, and push new ideas forward without waiting to be asked. Extra work pays off: putting in more effort at the beginning of development benefits the team in the long run, with stronger design quality, fewer downstream issues, and a more efficient workflow for everyone.',
        media: '',
      },
    ],
  },
  {
    projectId: 'p3',
    title: 'Kinetic Type',
    cover: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80',
    role: 'Creative Developer',
    duration: '6 Weeks',
    year: 'Q4 2023',
    status: 'Live',
    tags: ['WebGL', 'Typography', 'Open Source'],
    blocks: [
      {
        sectionLabel: 'CONTEXT',
        heading: 'A WebGL playground for type in motion.',
        body: 'Kinetic Type started as a side project to explore what typography looks like when it\'s fully freed from static constraints — rendered in WebGL with physics, fluid dynamics, and real-time interaction.',
        media: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=900&q=80',
      },
      {
        subLabel: 'Context 1.1 – motivation',
        heading: 'Type on the web has always been decoration, not substance.',
        body: 'Web typography is largely about legibility and hierarchy. Kinetic Type asks: what if letterforms were materials? What if they had weight, drag, heat? This project treats glyphs as first-class physical objects.',
        media: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
      },
      {
        sectionLabel: 'PROCESS',
        heading: 'Shader-first design — building in GLSL before Figma.',
        body: 'The entire visual language was developed in shaders first. Color, form, motion emerged from the constraints of real-time rendering. Figma came later to codify the results into usable components and motion specs.',
        media: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80',
      },
      {
        sectionLabel: 'OUTCOME',
        heading: 'Live — open source and used in production by two studios.',
        body: 'Kinetic Type is open source and has been integrated into production projects by two independent design studios. The core renderer is used as a drop-in for hero sections and interactive brand installations.',
      },
    ],
  },
  {
    projectId: 'p4',
    title: 'Void Shell',
    cover: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    role: 'Solo Designer & Developer',
    duration: '8 Months',
    year: 'Q2 2024',
    status: 'Alpha',
    tags: ['Developer Tools', 'Minimalism', 'UX'],
    blocks: [
      {
        sectionLabel: 'CONTEXT',
        heading: 'A developer environment that gets out of the way.',
        body: 'Void Shell is a minimalist productivity environment for developers who want zero visual noise — no tabs, no sidebars, no status bars by default. Just code and the terminal, in a carefully considered monochromatic space.',
        media: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
      },
      {
        subLabel: 'Context 1.1 – design philosophy',
        heading: 'Subtraction as a design act.',
        body: 'Most developer tools compete on features. Void Shell competes on absence. Every element that remains has survived a deliberate decision to keep it. The result is an environment that respects the user\'s attention as the scarcest resource.',
        media: 'https://images.unsplash.com/photo-1614332287897-cdc485fa562d?auto=format&fit=crop&w=900&q=80',
      },
      {
        sectionLabel: 'PROCESS',
        heading: 'Designing through daily use — eating your own cooking.',
        body: 'Void Shell was designed by using it. Every friction point encountered during daily development work became a design problem to solve. The tool evolved through 8 months of personal use before a single external user saw it.',
        media: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=900&q=80',
      },
      {
        sectionLabel: 'OUTCOME',
        heading: 'Launching Q2 — currently in closed alpha.',
        body: 'Void Shell is in closed alpha with 40 developers. Launch is planned for Q2. The focus for the next phase is plugin architecture — allowing power users to add back exactly what they need, on their own terms.',
      },
    ],
  },
]

/**
 * Deterministic Mermaid samples for the docs, design system and tests.
 * Content is a small sample workspace, so diagrams read like a product
 * rather than lorem ipsum.
 */
export interface MermaidSample {
  id: string
  label: string
  /** One line on what the diagram type is for. */
  description: string
  code: string
}

export const MERMAID_SAMPLES: MermaidSample[] = [
  {
    id: 'flowchart',
    label: 'Flowchart',
    description: 'Branching steps in a process.',
    code: `flowchart LR
  A[Brief] --> B{Scope clear?}
  B -->|Yes| C[Script]
  B -->|No| D[Client call]
  D --> C
  C --> E[Shoot]
  E --> F[Edit]
  F --> G[Publish]`,
  },
  {
    id: 'sequence',
    label: 'Sequence',
    description: 'Messages between people and systems over time.',
    code: `sequenceDiagram
  participant M as Mahmoud
  participant N as Northbeam
  participant P as Pipeline
  M->>N: Send ep. 3 cut
  N-->>M: Two notes on the intro
  M->>P: Queue revision
  P-->>M: Render done in 4m
  M->>N: Deliver v2`,
  },
  {
    id: 'class',
    label: 'Class',
    description: 'Types, attributes and relationships.',
    code: `classDiagram
  class Project {
    +String name
    +String client
    +Status status
    +publish()
  }
  class Video {
    +String title
    +Int duration
    +render()
  }
  class Client {
    +String company
    +String contact
  }
  Client "1" --> "*" Project : commissions
  Project "1" --> "*" Video : contains`,
  },
  {
    id: 'state',
    label: 'State',
    description: 'The lifecycle of one record.',
    code: `stateDiagram-v2
  [*] --> Draft
  Draft --> InReview: submit
  InReview --> Draft: changes
  InReview --> Scheduled: approve
  Scheduled --> Published: go live
  Published --> Archived: season ends
  Archived --> [*]`,
  },
  {
    id: 'er',
    label: 'Entity relationship',
    description: 'Database tables and their keys.',
    code: `erDiagram
  CLIENT ||--o{ PROJECT : commissions
  PROJECT ||--o{ VIDEO : contains
  VIDEO ||--o{ NOTE : receives
  CLIENT {
    string id PK
    string company
    string contact
  }
  PROJECT {
    string id PK
    string client_id FK
    string name
  }
  VIDEO {
    string id PK
    string project_id FK
    int duration_s
  }`,
  },
  {
    id: 'gantt',
    label: 'Gantt',
    description: 'A production schedule over weeks.',
    code: `gantt
  title Northbeam spring series
  dateFormat YYYY-MM-DD
  section Pre-production
  Brief and outline :a1, 2026-01-05, 4d
  Script            :a2, after a1, 5d
  section Production
  Shoot day         :b1, after a2, 2d
  Edit              :b2, after b1, 6d
  section Launch
  Review            :c1, after b2, 3d
  Publish           :c2, after c1, 1d`,
  },
  {
    id: 'pie',
    label: 'Pie',
    description: 'A part-to-whole split.',
    code: `pie title Where the production hours go
  "Editing" : 38
  "Scripting" : 22
  "Shooting" : 18
  "Client calls" : 12
  "Admin" : 10`,
  },
  {
    id: 'journey',
    label: 'User journey',
    description: 'A person’s experience, step by step.',
    code: `journey
  title New client onboarding
  section First contact
    Intro call: 4: Mahmoud, Client
    Send proposal: 3: Mahmoud
  section Kickoff
    Sign scope: 5: Client
    Share brief: 4: Client, Mahmoud
  section First delivery
    Draft cut: 3: Mahmoud
    Feedback: 4: Client`,
  },
  {
    id: 'mindmap',
    label: 'Mindmap',
    description: 'Ideas branching from one theme.',
    code: `mindmap
  root((Mahmoud Learns))
    Series
      Northbeam spring
      Querykit launch
      Formwell tokens
    Formats
      Long form
      Shorts
      Newsletter
    Research
      Interviews
      Tool teardowns`,
  },
  {
    id: 'timeline',
    label: 'Timeline',
    description: 'Events in order, grouped by period.',
    code: `timeline
  title Mahmoud Learns milestones
  2024 : First client video
       : Newsletter starts
  2025 : 50th episode
       : Studio upgrade
  2026 : Northbeam series
       : Course launch`,
  },
  {
    id: 'quadrant',
    label: 'Quadrant',
    description: 'Two axes for comparing options.',
    code: `quadrantChart
  title Reach against effort
  x-axis Low effort --> High effort
  y-axis Low reach --> High reach
  quadrant-1 Do next
  quadrant-2 Plan
  quadrant-3 Drop
  quadrant-4 Fill in
  Northbeam series: [0.72, 0.82]
  Querykit launch: [0.55, 0.66]
  Formwell tutorial: [0.35, 0.44]
  Typelane shorts: [0.62, 0.28]`,
  },
  {
    id: 'gitGraph',
    label: 'Git graph',
    description: 'Branches, commits and merges.',
    code: `gitGraph
  commit id: "brief"
  commit id: "script"
  branch edit
  checkout edit
  commit id: "rough cut"
  commit id: "colour"
  checkout main
  merge edit
  commit id: "publish"`,
  },
  {
    id: 'xychart',
    label: 'XY chart',
    description: 'Values across categories, bars and lines.',
    code: `xychart-beta
  title Views per episode
  x-axis [ep1, ep2, ep3, ep4, ep5, ep6]
  y-axis "Views (k)" 0 --> 40
  bar [12, 18, 16, 24, 31, 28]
  line [12, 18, 16, 24, 31, 28]`,
  },
  {
    id: 'kanban',
    label: 'Kanban',
    description: 'Work columns with cards.',
    code: `kanban
  todo[To do]
    task1[Write ep. 7 script]
    task2[Book studio]
  doing[In progress]
    task3[Edit Northbeam ep. 3]
  review[Review]
    task4[Querykit launch cut]
  done[Done]
    task5[Formwell tutorial]`,
  },
  {
    id: 'sankey',
    label: 'Sankey',
    description: 'Where a quantity flows between stages.',
    code: `sankey-beta
Homepage,Newsletter,420
Homepage,YouTube,260
Newsletter,Booking,180
YouTube,Booking,90
Newsletter,Archive,240
YouTube,Archive,170`,
  },
]

export const MERMAID_SAMPLE_BY_ID = new Map(
  MERMAID_SAMPLES.map((sample) => [sample.id, sample])
)

/** Intentionally broken source for the error state. */
export const MERMAID_BROKEN_SAMPLE = `flowchart LR
  A[Brief] --> B{Scope clear?}
  B -->|Yes| C[Script
  C --> E[Shoot]`

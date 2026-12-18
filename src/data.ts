export const owner = {
  name: "Mohammad Zaid",
  location: "Penang, Malaysia",
  linkedin: "https://www.linkedin.com/in/moniszaid",
  github: "https://github.com/zaidmonis",
  site: "https://mzaid.dev",
  roles: "Engineer. Builder. Photographer.",
  intro:
    "I build backend systems and tools<br>that help teams ship with confidence.",
  degree: "Master of Computer Applications, IP University, Delhi.",
};
export const projects = [
  {
    slug: "migration",
    title: "Thoughtworks migration tooling",
    tag: "Data engineering",
    desc: "Moving 50M+ records from SQL Server to Salesforce through S3. A migration that once took weeks ran in about 24 hours.",
    stack: "SQL Server · Amazon S3 · Salesforce",
    art: "50M+",
    rows: [
      [
        "The opportunity",
        "A shorter migration window",
        "With tens of millions of records to move, the time between reading the source and loading the destination mattered. A process measured in weeks made each migration a major commitment.",
      ],
      [
        "My contribution",
        "Tools for the handoff",
        "At Thoughtworks I built tooling for the path from SQL Server through Amazon S3 into Salesforce. Each part of that path had a different job.",
      ],
      [
        "01 / Source",
        "SQL Server",
        "The source held more than 50 million records. Extracting the data was the first step in making it available outside the database.",
      ],
      [
        "02 / Staging",
        "Amazon S3",
        "S3 served as the intermediate store. It separated the work of reading SQL Server from loading the destination.",
      ],
      [
        "03 / Destination",
        "Salesforce",
        "The last step was getting the staged records into Salesforce. The measure that mattered was the time for the whole migration.",
      ],
      [
        "Team outcome",
        "About 24 hours",
        "The team moved more than 50 million records and cut the migration window from weeks to about a day.",
      ],
    ],
  },
  {
    slug: "dominos",
    title: "Domino’s delivery pipeline",
    tag: "Quality engineering",
    desc: "Bringing Playwright and contract tests into CI/CD at Domino’s through Lavu Tech Solutions in Malaysia.",
    stack: "Playwright · Contract testing · CI/CD",
    art: "Build. Test. Ship.",
    rows: [
      [
        "The challenge",
        "Catch changes earlier",
        "A browser test can tell you a workflow broke. By itself, it can’t always tell you which service changed.",
      ],
      [
        "Shift-left testing",
        "Two levels of feedback",
        "Through Lavu Tech Solutions I worked on Playwright coverage for browser workflows and contract tests for the interfaces between services.",
      ],
      [
        "Delivery",
        "Checks in the pipeline",
        "CI/CD automation brings both kinds of feedback to the team while the code change is still fresh. The goal was to surface failures before release.",
      ],
    ],
  },
  {
    slug: "seagate",
    title: "Seagate manufacturing services",
    tag: "Backend engineering",
    desc: "Building C# and .NET services for shop-floor workflows with Seagate through YASH in Penang.",
    stack: "C# · .NET 10 · Oracle · Kubernetes",
    art: "Factory floor",
    rows: [
      [
        "Penang / 2026",
        "Software on the shop floor",
        "A manufacturing recipe tells a machine how to process a batch of wafers. Different machines need different instructions. In the legacy application, the code for building those recipes lived together, making it hard to change one machine’s logic independently.",
      ],
      [
        "My role",
        "Separating the services",
        "I led the migration of recipe-building code into .NET 10 services on Kubernetes. I built services to check which machines could process a batch, coordinate recipe requests and keep a history of the results in Oracle. I then moved machine-specific logic into services the team could deploy independently.",
      ],
      [
        "Shared code",
        "What every service needs",
        "The first migration gave us a working example. I packaged common validation, messaging and recipe processing in a versioned NuGet library. Using dependency injection let each service supply its own implementation where the machines differed.",
      ],
      [
        "API testing",
        "What if a machine stops responding?",
        "I built a test kit that simulates equipment and the services it talks to. We could test a valid recipe, a rejected request and a machine that failed to respond without connecting to factory equipment. The tests ran in the delivery pipeline.",
      ],
      [
        "Production",
        "Did the change take effect?",
        "A successful deployment alone couldn’t tell us whether a running service had picked up a configuration change. I built a pipeline that applies only what changed and checks the running services afterward. Production changes require manual approval.",
      ],
      [
        "On the shop floor",
        "Making exceptions visible",
        "I also updated the measurement screen to flag readings outside the limits stored in Oracle. Selecting a batch opens its route in the same interface, so the person investigating a reading can see where that batch has been.",
      ],
      [
        "Team delivery",
        "A repeatable migration",
        "I helped deliver 12+ services as part of the migration. For each new machine family, the team could start with a tested library, simulated dependencies and deployment templates, then focus on the rules specific to that equipment.",
      ],
    ],
  },
  {
    slug: "minibank",
    title: "Minibank",
    tag: "Event-driven services",
    desc: "An independent exploration of event-driven .NET services with Kafka and Keycloak.",
    stack: ".NET · Kafka · Keycloak",
    art: "Minibank",
    rows: [
      [
        "Engineering notes",
        "Where service boundaries go",
        "Minibank explores how services communicate when a change in one part of the system matters to another.",
      ],
      [
        "Events",
        "Kafka and .NET",
        "Kafka carries events between services. One design question is how a consumer should react when it sees the same event twice.",
      ],
      [
        "Identity",
        "Keycloak",
        "Keycloak provides a separate place to manage identity alongside the .NET services.",
      ],
      [
        "Status and limits",
        "Independent project",
        "The aim is to explore service boundaries and identity. Production readiness, throughput and financial use have not been validated.",
      ],
    ],
  },
  {
    slug: "pouch",
    title: "Pouch",
    tag: "API development",
    desc: "A Spring Boot project exploring how callers can select the fields they need from an API response.",
    stack: "Java · Spring Boot · Response projection",
    art: "{ fields }",
    rows: [
      [
        "Design question",
        "What should a response contain?",
        "A list view may need only a name and identifier, while a detail view needs the full object. Pouch explores how one API can serve both.",
      ],
      [
        "Example",
        "Choosing fields",
        "Consider a product with an ID, name and description. Projecting just the ID and name lets a list consume a smaller representation.",
      ],
      [
        "Engineering notes",
        "Spring Boot",
        "Response projection concerns the shape of the returned data. Access control still needs its own checks before fields are exposed.",
      ],
      [
        "Status and limits",
        "Independent exploration",
        "Reducing unused fields is a design goal. No production performance or bandwidth savings are claimed.",
      ],
    ],
  },
];
export const currentWork = {
  label: "Seagate through YASH / Penang · 2026",
  title: "One codebase.",
  emphasis: "12+ services.",
  summary:
    "I helped move the code that prepares instructions for wafer manufacturing equipment into .NET 10 services on Kubernetes. Each machine family has its own rules. I built the tools the team could reuse across them.",
  examples: [
    [
      "Shared library",
      "I packaged common recipe processing and messaging in a versioned .NET library.",
    ],
    [
      "API test kit",
      "I simulated equipment responses so we could test failures without a live machine.",
    ],
    [
      "Deployment checks",
      "I built a pipeline that verifies whether running services picked up each configuration change.",
    ],
  ],
  about:
    "I led the engineering work to move wafer recipe logic into independently deployable .NET 10 services. I also built the shared library, API test kit and deployment templates the team used for later migrations.",
  practice:
    "For one manufacturing service, I needed to test what happened when a machine didn’t respond. I built a reusable test kit that could simulate that failure and run the same check in the delivery pipeline.",
};
export const aiWork = {
  intro:
    "I built a set of tools that lets an AI assistant trace a change from a Jira issue to the code, the tests and the build that ran them.",
  scope: [
    ["4", "MCP servers"],
    ["24", "tools"],
    ["6", "reusable skills"],
  ],
  servers: [
    {
      name: "Code index",
      action: "Trace dependencies",
      question: "Which services call this API?",
      answer:
        "The assistant searches a local index for the route and its callers. It returns short code excerpts and checks each citation against the indexed Git snapshot.",
      boundary: "Read-only search · Local embeddings",
    },
    {
      name: "GitLab",
      action: "Investigate builds",
      question: "Why did the pipeline fail?",
      answer:
        "The assistant finds the failed job and reads the relevant part of its log. It compares that evidence with the actual code changes so a developer can check the diagnosis.",
      boundary: "Limited log excerpts · Approval before pushing code",
    },
    {
      name: "Jira",
      action: "Check delivery status",
      question: "Is this issue ready for review?",
      answer:
        "The assistant reads the acceptance criteria, comments and available status changes. It can draft an update with the supporting commit and test results for a developer to review.",
      boundary: "Approval required for comments and status changes",
    },
    {
      name: "Oracle",
      action: "Inspect data",
      question: "Does the data match the API contract?",
      answer:
        "The assistant checks column types and runs a parameterized query with a result limit. If the result is incomplete, the tool marks it so the assistant can explain what’s missing.",
      boundary: "Read-only transactions · Rollback after each query",
    },
  ],
  workflows: [
    [
      "Deliver a story",
      "Start with the issue and its acceptance criteria. Trace dependencies, implement the change and check the build. Ask for approval before pushing or updating the issue.",
    ],
    [
      "Create a .NET service",
      "Set up the service, tests, configuration, container and deployment files together. Verify the build and document how to run it.",
    ],
    [
      "Test an API",
      "Read the existing contracts and fixtures, then model how dependencies behave. Exercise both valid requests and failure cases.",
    ],
    [
      "Find test inputs",
      "Trace a request across services to identify compatible sample data. Check the inputs without changing the underlying records.",
    ],
    [
      "Capture process data",
      "Follow the existing service behavior to determine what to record at the start of a job, what to send when it finishes and how to test both steps.",
    ],
    [
      "Summarize delivered work",
      "Compare issues and timelines with commits, code changes and merge requests. Distinguish completed work from open reviews and flag gaps in the evidence.",
    ],
  ],
  index:
    "I combined local embeddings with SQLite full-text search and exact symbol lookup. A developer can start with a concept, follow a dependency and inspect the lines that support the answer. I redact secrets before indexing and reuse embeddings when files haven’t changed.",
  coverage:
    "In the snapshot I reviewed, the indexer discovered 421 repositories. It had fully indexed 25 of them, covering 10,546 files and 11,157 recorded relationships. Search results describe that indexed subset.",
  tests: [
    [
      "91",
      "Oracle MCP",
      "I tested query validation, rollback, cancellation, data conversion, result limits and secret redaction.",
    ],
    [
      "24",
      "Code index MCP",
      "I tested incremental indexing, recovery after interruption, stale citations, offline search and real MCP client requests.",
    ],
  ],
  tooling:
    "I built tools using the Model Context Protocol (MCP) to help developers investigate failed GitLab pipelines, look up Jira issues and summarize changes across projects.",
};
export const metrics = [
  ["50M", "+", "records migrated with the Thoughtworks team"],
  ["85", "%", "reduction in deployment time with shared CI/CD templates"],
  ["10", "+", "teams covered by AKS spot compute optimization"],
];
export const perspectives = [
  [
    "Build",
    "Structure",
    "Give an idea structure.",
    "Backend services that connect day-to-day work to data, from a factory floor to a migration pipeline.",
    "Explore the projects",
    "/work",
  ],
  [
    "Automate",
    "Ripples",
    "Make the next release easier.",
    "Reusable CI/CD templates helped teams cut deployment time by up to 85%.",
    "See the delivery work",
    "/work/dominos",
  ],
  [
    "Connect",
    "Constellation",
    "Connect the moving parts.",
    "Service contracts and shared tools give teams a way to change their software together.",
    "Read my story",
    "/about",
  ],
];
export const disciplines = [
  [
    "Backend engineering",
    "Start with the workflow.",
    "I trace a request from the person making it to the records that change, then decide where the service boundaries belong.",
    "C# · .NET · Spring Boot · Oracle",
    "Map the workflow",
    "Define the contract",
    "Build the service",
    "/work/seagate",
  ],
  [
    "Automation & quality",
    "Make failures visible.",
    "I look for the earliest place to catch a change, from a service contract to an end-to-end browser journey.",
    "Playwright · Contract testing · CI/CD",
    "Identify the risk",
    "Choose the test",
    "Automate the check",
    "/work/dominos",
  ],
  [
    "Data & infrastructure",
    "Follow the data.",
    "I look at the work a system has to do, how long it takes and the compute resources it needs.",
    "SQL Server · Amazon S3 · Kafka · AKS",
    "Trace the data",
    "Measure the bottleneck",
    "Refine the pipeline",
    "/work/migration",
  ],
];
export const journey = [
  [
    "India",
    "Building at Thoughtworks.",
    "I worked on data migration tooling, moving millions of records between SQL Server and Salesforce.",
  ],
  [
    "2024",
    "A move to Malaysia.",
    "At Domino’s through Lavu Tech Solutions, I focused on test automation and delivery pipelines.",
  ],
  [
    "Today",
    "On the factory floor.",
    "Since 2026, I’ve worked on manufacturing services for Seagate through YASH in Penang, Malaysia.",
  ],
  [
    "Next",
    "Better tools for teams.",
    "I want to keep exploring distributed systems and tools that make everyday engineering easier.",
  ],
];
export const films = [
  "Response projection",
  "A migration in a day",
  "Testing service contracts",
  "Events in Minibank",
  "Through the lens",
  "On the shop floor",
];
export const topics = [
  "Backend systems",
  "Data migration",
  "Test automation",
  "Developer tooling",
];
export const skills = [
  ["Backend development", "C#, .NET and Java with Spring Boot."],
  [
    "Database systems",
    "SQL Server for data extraction and Oracle for manufacturing services.",
  ],
  ["Event-driven systems", "Kafka and event-driven communication in Minibank."],
  ["API design", "Response projection in Pouch and service contracts."],
  [
    "Cloud infrastructure",
    "Amazon S3 for staging and AKS spot compute optimization.",
  ],
  ["Delivery pipelines", "CI/CD automation and shared deployment templates."],
  ["Browser testing", "Playwright for end-to-end workflows."],
  ["Identity", "Keycloak for identity management in Minibank."],
  [
    "Manufacturing systems",
    "I built .NET 10 services for wafer manufacturing, from equipment selection and recipe processing to tracking results in Oracle.",
  ],
  [
    "API and integration testing",
    "I built a reusable test kit with simulated dependencies and added automated checks to the CI pipeline.",
  ],
  [
    "Kubernetes deployments",
    "I created Docker and Kubernetes templates and automated checks that confirm running services picked up configuration changes.",
  ],
  ["AI developer tools", aiWork.tooling],
  ["Photography", "An independent interest in composition and everyday life."],
];

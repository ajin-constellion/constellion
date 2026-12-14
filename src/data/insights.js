export const insights = [
  {
    "id": "enterprise-ai-operating-model",
    "category": "technology-insights",
    "title": "The enterprise AI operating model",
    "excerpt": "The next wave of AI value depends less on models — and more on how work, data and accountability are designed.",
    "date": "2026-12-08",
    "dateLabel": "08 Dec 2026",
    "readTime": "8 min read",
    "author": "Constellion AI Practice",
    "tone": "violet",
    "featured": true,
    "takeaways": [
      "AI value compounds when use cases share platforms, data and governance.",
      "The operating model — not the model — is the real differentiator.",
      "A small central team plus federated delivery beats either extreme."
    ],
    "body": [
      {
        "heading": "The pilot trap",
        "paragraphs": [
          "Most large enterprises have now run dozens of AI experiments. A much smaller number can point to intelligent systems in daily production, with owners, service levels and measured outcomes. The gap is rarely about model quality. It is about the operating model that surrounds the model.",
          "Pilots are designed to answer a technical question: can this work? Production asks a different set of questions: who owns it, what data feeds it, how is it evaluated, who is accountable when it fails, and how does it change as the business changes?"
        ]
      },
      {
        "heading": "Three layers of an AI capability",
        "paragraphs": [
          "A durable AI capability has three layers. The first is a portfolio: a deliberate, ranked set of use cases connected to value pools rather than curiosity. The second is a platform: shared access to models, data, retrieval, evaluation and monitoring, so teams do not rebuild the same scaffolding. The third is governance: clear intended use, human oversight and evidence that the system behaves as expected.",
          "When those layers exist, delivery becomes faster and cheaper with each use case. When they do not, every project is a bespoke science experiment followed by an integration crisis."
        ]
      },
      {
        "heading": "Central and federated, not one or the other",
        "paragraphs": [
          "The debate between a central AI centre of excellence and federated teams is usually framed as a choice. In practice the strongest models are hybrids. A central group owns standards, reusable components, evaluation practice and vendor decisions. Federated product teams own use cases close to the work, with AI engineers embedded alongside domain experts.",
          "The centre of excellence is not a gate. It is a service: it makes the right thing the easy thing. Its success is measured by the number of use cases that reach production without it needing to be in the room."
        ]
      },
      {
        "heading": "Measure the system, not the demo",
        "paragraphs": [
          "AI metrics should look like product metrics: task completion, time saved, error rates, escalation frequency and cost per interaction. Offline evaluation gates releases; online monitoring catches drift, edge cases and unexpected user behaviour. Both are necessary.",
          "Enterprises that treat evaluation as an engineering discipline — with datasets, versioning and thresholds — ship with far more confidence than those that rely on a convincing demo."
        ]
      }
    ]
  },
  {
    "id": "digital-twins-production",
    "category": "engineering-innovation",
    "title": "Digital twins: from pilot to production",
    "excerpt": "What separates industrial digital twin programmes that scale from those that stall after the demo.",
    "date": "2026-11-29",
    "dateLabel": "29 Nov 2026",
    "readTime": "6 min read",
    "author": "Advanced Engineering Practice",
    "tone": "cyan",
    "takeaways": [
      "Start with a decision, not a model of everything.",
      "Twin fidelity should be earned as trust grows.",
      "Operational ownership decides whether a twin survives."
    ],
    "body": [
      {
        "heading": "A twin is a tool, not a trophy",
        "paragraphs": [
          "Digital twins are frequently sold as a complete virtual replica of a plant, network or product. That ambition is admirable and almost always the wrong place to start. A twin earns its place by improving a specific decision: whether to change a line, when to service an asset, how to sequence commissioning.",
          "Programmes that begin with a decision tend to reach production. Programmes that begin with a comprehensive model tend to produce an impressive demonstration and no operational habit."
        ]
      },
      {
        "heading": "Earn fidelity",
        "paragraphs": [
          "Every additional layer of fidelity costs data, calibration and maintenance. The useful question is not “how accurate can this be?” but “how accurate does this decision need to be?”. A maintenance twin may need condition signals and failure history. A commissioning twin needs geometry, control logic and timing.",
          "We phase twins deliberately: observe, then predict, then prescribe. Each phase is validated against reality before the next is funded."
        ]
      },
      {
        "heading": "The IT/OT seam",
        "paragraphs": [
          "The hardest engineering is rarely the model. It is the seam between operational technology and enterprise IT: protocols, latency, network segmentation, data contracts and change control that respects uptime and safety.",
          "Successful twins treat that seam as a product interface. Data flows are documented, secured and monitored, with clear ownership on both sides. Without that, the twin quietly decays as soon as the commissioning project ends."
        ]
      },
      {
        "heading": "Who owns it on Monday?",
        "paragraphs": [
          "A twin needs an operational home: a team that watches it, calibrates it and decides what changes. That team is usually a blend of process engineers, controls specialists and software engineers. Naming it before build begins is one of the strongest predictors of long-term value."
        ]
      }
    ]
  },
  {
    "id": "zero-trust-multi-cloud",
    "category": "technology-insights",
    "title": "Zero trust for a multi-cloud estate",
    "excerpt": "A practical reference architecture for identity-first security across hybrid and multi-cloud environments.",
    "date": "2026-11-18",
    "dateLabel": "18 Nov 2026",
    "readTime": "7 min read",
    "author": "Cyber & Trust Practice",
    "tone": "amber",
    "takeaways": [
      "Identity is the new perimeter — and the new attack surface.",
      "Policy should be central; enforcement should be local.",
      "Prove controls continuously, not once a year."
    ],
    "body": [
      {
        "heading": "Why multi-cloud breaks the old model",
        "paragraphs": [
          "Traditional perimeter security assumed a trusted inside and an untrusted outside. Multi-cloud estates dissolve that boundary: workloads talk to each other across providers, suppliers connect directly, and employees work from anywhere on managed and unmanaged devices.",
          "In that environment, network location says very little about trust. Identity, device posture and context become the signals that matter."
        ]
      },
      {
        "heading": "A working reference architecture",
        "paragraphs": [
          "A practical zero-trust architecture has four layers. A central identity provider with strong authentication and lifecycle management. A policy layer that expresses who can reach what, under which conditions. Enforcement points close to the workload — service meshes, cloud-native controls, secure web gateways and brokered access. And telemetry that makes every decision observable.",
          "The pattern that works is central policy with distributed enforcement. Centralising everything into a single choke point creates availability risk and political friction; distributing policy creates drift. Keep the decision logic central and the enforcement local."
        ]
      },
      {
        "heading": "Migrate the crown jewels first",
        "paragraphs": [
          "Zero-trust programmes fail when they attempt to boil the ocean. Start with the identities and workloads that carry the most risk: privileged administrators, production data, software supply chains and remote access to operational systems.",
          "Each migration should remove standing access, add continuous verification and produce evidence. Over time the pattern becomes the default for new workloads, and the legacy estate shrinks by attrition."
        ]
      },
      {
        "heading": "Assurance is continuous",
        "paragraphs": [
          "Controls decay. Policies accumulate exceptions, roles drift and new services bypass the pattern. Continuous assurance — automated checks, policy-as-code and regular adversarial testing — is what keeps a zero-trust estate honest."
        ]
      }
    ]
  },
  {
    "id": "agentic-workflows-guardrails",
    "category": "engineering-innovation",
    "title": "Agentic workflows need guardrails, not gates",
    "excerpt": "How to give AI agents enough autonomy to be useful without handing them the keys to the enterprise.",
    "date": "2026-11-06",
    "dateLabel": "06 Nov 2026",
    "readTime": "9 min read",
    "author": "Bespoke AI Studio",
    "tone": "violet",
    "takeaways": [
      "Bound autonomy by consequence, not by enthusiasm.",
      "Every tool call should be observable and reversible.",
      "Human approval is a design material, not a failure."
    ],
    "body": [
      {
        "heading": "The autonomy spectrum",
        "paragraphs": [
          "Agentic systems are not binary. At one end, an agent suggests and a human acts. At the other, an agent plans, calls tools and completes a multi-step workflow unsupervised. Most valuable enterprise use cases sit in between.",
          "The right level of autonomy is a function of consequence. A drafting assistant can be generous; an agent that issues refunds or changes production configuration cannot. Designing that boundary explicitly is the core engineering decision."
        ]
      },
      {
        "heading": "Guardrails that actually guard",
        "paragraphs": [
          "Useful guardrails are structural. Scoped tool permissions, typed inputs, allow-lists, spend and rate limits, sandboxed execution and mandatory confirmation for irreversible actions. Prompt instructions are not a security control.",
          "Every agent action should be logged with the context that produced it: the plan, the tool called, the arguments, the result and the human decision if one was required. That record is what makes incidents debuggable and audits survivable."
        ]
      },
      {
        "heading": "Evaluate trajectories, not just answers",
        "paragraphs": [
          "Traditional model evaluation checks an output against a reference. Agents need trajectory evaluation: did the agent choose sensible tools, recover from errors, avoid unnecessary actions and stop at the right moment?",
          "We build scenario suites that replay realistic tasks, including adversarial and ambiguous ones, and gate releases on success, safety and cost thresholds."
        ]
      },
      {
        "heading": "Start boring",
        "paragraphs": [
          "The most successful agent deployments we see are deliberately unglamorous: narrow scope, a small set of trusted tools, a clear escalation path and a human owner. They earn additional autonomy by accumulating evidence, not by promising it."
        ]
      }
    ]
  },
  {
    "id": "dashboards-to-data-products",
    "category": "technology-insights",
    "title": "From dashboards to data products",
    "excerpt": "Why the next phase of analytics is less about visualisation and more about ownership, contracts and trust.",
    "date": "2026-10-24",
    "dateLabel": "24 Oct 2026",
    "readTime": "6 min read",
    "author": "Data & Intelligence Practice",
    "tone": "cyan",
    "takeaways": [
      "A dashboard is an output; a data product is an asset.",
      "Ownership and service levels are what create trust.",
      "Fewer, better decision products beat a gallery of reports."
    ],
    "body": [
      {
        "heading": "The report graveyard",
        "paragraphs": [
          "Most enterprises have more dashboards than decisions. Reports accumulate because building one is easy and retiring one is political. Usage concentrates on a small fraction, while the rest consume engineering time and cloud spend.",
          "The problem is not visualisation. It is that reports are treated as projects rather than products, with no owner, no service level and no lifecycle."
        ]
      },
      {
        "heading": "What makes data a product",
        "paragraphs": [
          "A data product has a named owner, a defined consumer, documented semantics and a contract: freshness, quality, availability and change policy. It is versioned, monitored and supported. Consumers can build on it without re-validating the basics every time.",
          "That shift — from supplying tables to supplying trustworthy assets — changes how data teams prioritise. They stop taking orders and start managing a portfolio."
        ]
      },
      {
        "heading": "Design around decisions",
        "paragraphs": [
          "The strongest data products are built around a recurring decision: which customers to prioritise, where to deploy inventory, when to intervene on an asset. Designing backwards from that decision clarifies granularity, latency and the level of explanation required.",
          "It also creates a natural test of value. If a product does not change a decision, it does not need to exist."
        ]
      },
      {
        "heading": "The operating model follows",
        "paragraphs": [
          "Data products only work with federated ownership and central standards. Domain teams own meaning and quality; a central platform team owns the paved road. Governance becomes a set of contracts rather than a committee."
        ]
      }
    ]
  },
  {
    "id": "ai-on-the-factory-floor",
    "category": "industry-perspectives",
    "title": "The quiet AI revolution on the factory floor",
    "excerpt": "The most durable industrial AI is not flashy. It is inspection, scheduling and maintenance — measured in uptime.",
    "date": "2026-10-12",
    "dateLabel": "12 Oct 2026",
    "readTime": "7 min read",
    "author": "Manufacturing Practice",
    "tone": "amber",
    "takeaways": [
      "Industrial AI succeeds when it respects safety and uptime.",
      "Machine vision and maintenance deliver value long before autonomy.",
      "OT data quality is the real bottleneck."
    ],
    "body": [
      {
        "heading": "Away from the spotlight",
        "paragraphs": [
          "Industrial AI rarely makes headlines. It looks like a vision system catching coating defects at line speed, a scheduler rebalancing production after a supplier delay, or a model flagging a bearing that will fail in three weeks.",
          "These systems share a virtue: their value is measured in uptime, yield and scrap, not in novelty. That clarity is why they survive."
        ]
      },
      {
        "heading": "Respect the constraints",
        "paragraphs": [
          "Factories are not data centres. Networks are segmented, latency budgets are tight and change windows are short. Safety and availability outrank elegance. A model that is 3% more accurate but requires a risky network change is usually the wrong model.",
          "The best deployments push inference to the edge where latency demands it, keep control loops deterministic, and treat AI as advisory where safety is at stake."
        ]
      },
      {
        "heading": "The data is messier than the demo",
        "paragraphs": [
          "OT data arrives with clock drift, missing tags, changing recipes and years of undocumented workarounds. Successful programmes invest early in signal inventories, time alignment and labelling discipline.",
          "They also start with a narrow asset or line where the data is well understood, then expand once the pattern is proven."
        ]
      },
      {
        "heading": "People make it stick",
        "paragraphs": [
          "Process engineers and operators decide whether an AI system is trusted. Involving them in defining the problem, labelling examples and reviewing outputs is not change management at the end — it is how the model gets good in the first place."
        ]
      }
    ]
  },
  {
    "id": "state-of-enterprise-ai-2026",
    "category": "research-reports",
    "title": "State of Enterprise AI 2026",
    "excerpt": "Our survey of 420 technology and business leaders on where AI value is landing — and where it is still stuck.",
    "date": "2026-09-30",
    "dateLabel": "30 Sep 2026",
    "readTime": "12 min read",
    "author": "Constellion Research",
    "tone": "rose",
    "takeaways": [
      "68% of leaders report AI in production; only 22% can quantify value.",
      "Data readiness remains the top constraint for the third year running.",
      "Organisations with a central platform ship 2.6x more use cases."
    ],
    "body": [
      {
        "heading": "Production is no longer the barrier",
        "paragraphs": [
          "For the first time in our annual survey, a clear majority of enterprises — 68% — report at least one AI system in production. Adoption has moved from experimentation to expectation. The harder question is value.",
          "Only 22% of respondents could quantify the financial impact of their AI portfolio with confidence. The rest report anecdotal benefits, pilot savings that never reached the P&L, or metrics that measure model activity rather than business outcomes."
        ]
      },
      {
        "heading": "The platform dividend",
        "paragraphs": [
          "Organisations with a shared AI platform — common access to models, data, retrieval, evaluation and monitoring — shipped 2.6 times more use cases than those building each one bespoke. They also reported lower cost per use case and shorter time to production.",
          "The platform effect is strongest in data-heavy sectors such as financial services and manufacturing, where reuse across similar workflows is high."
        ]
      },
      {
        "heading": "Data readiness still leads the constraint list",
        "paragraphs": [
          "Asked to name the biggest obstacle, 41% cited data quality, access or governance — unchanged for three consecutive years. Skills and change management followed, with regulation rising sharply as a concern in financial services and healthcare.",
          "Notably, model capability was rarely cited as the primary blocker. The constraint is the environment around the model."
        ]
      },
      {
        "heading": "What leaders do differently",
        "paragraphs": [
          "The highest-performing group shared three habits: a ranked portfolio tied to value pools, named business owners for every production use case, and evaluation treated as an engineering discipline. They also retired weak use cases faster.",
          "The pattern suggests the next phase of enterprise AI will be less about adoption and more about portfolio management — choosing, measuring and stopping."
        ]
      }
    ]
  },
  {
    "id": "core-modernisation-without-stopping",
    "category": "industry-perspectives",
    "title": "Modernising the core without stopping the bank",
    "excerpt": "Why incremental decomposition beats big-bang replacement in financial services — and how to sequence it.",
    "date": "2026-09-16",
    "dateLabel": "16 Sep 2026",
    "readTime": "8 min read",
    "author": "Financial Services Practice",
    "tone": "violet",
    "takeaways": [
      "Big-bang core replacement concentrates risk at the worst moment.",
      "Strangler patterns need product boundaries, not just APIs.",
      "The operating model must change with the architecture."
    ],
    "body": [
      {
        "heading": "The appeal of the clean slate",
        "paragraphs": [
          "Legacy cores accumulate cost, complexity and constraints. A clean replacement is intellectually satisfying and easy to fund. It is also one of the riskiest programmes an institution can run, concentrating years of change into a single cutover.",
          "The alternative is less dramatic and far more reliable: decompose the core along product and customer boundaries, migrate capability by capability, and keep the institution running throughout."
        ]
      },
      {
        "heading": "Products, not tables",
        "paragraphs": [
          "Successful decomposition starts with business capabilities, not database schemas. A payments product, a customer profile or a lending decision has a natural boundary, an owner and a set of service levels. Those boundaries become the seams for extraction.",
          "APIs alone are not enough. Without product ownership and clear contracts, an API layer over a monolith simply hides the coupling."
        ]
      },
      {
        "heading": "Sequence for confidence",
        "paragraphs": [
          "The first extraction should be meaningful but not existential: high enough value to prove the pattern, low enough risk to recover from. Customer profile and reference data are common starting points; payments and ledgers come later, once the operating muscle exists.",
          "Each wave should retire legacy capability, not just add a parallel path. Otherwise the estate grows while the old core stays."
        ]
      },
      {
        "heading": "Change the operating model too",
        "paragraphs": [
          "A decomposed architecture run by the same committee and release process delivers little. Product teams, funding by outcome and independent deployment are part of the architecture. Institutions that treat them as optional end up with distributed monoliths."
        ]
      }
    ]
  },
  {
    "id": "cloud-economics-after-savings",
    "category": "industry-perspectives",
    "title": "Cloud economics after the easy savings",
    "excerpt": "The first wave of cloud savings came from waste. The next has to come from architecture and accountability.",
    "date": "2026-08-27",
    "dateLabel": "27 Aug 2026",
    "readTime": "6 min read",
    "author": "Cloud & Platform Practice",
    "tone": "cyan",
    "takeaways": [
      "Rightsizing has a floor; architecture sets the ceiling.",
      "Unit economics align engineering with the business.",
      "Showback changes behaviour faster than dashboards."
    ],
    "body": [
      {
        "heading": "The easy wins are gone",
        "paragraphs": [
          "Most mature cloud estates have already removed idle resources, purchased commitments and cleaned up storage. Those measures matter, but they produce a one-time step change. The next round of savings requires different work.",
          "Architecture decides cost: data movement, chatty services, always-on inference, duplicated platforms and retention policy. So does accountability: teams that never see their spend rarely optimise it."
        ]
      },
      {
        "heading": "Move from spend to unit economics",
        "paragraphs": [
          "A monthly cloud bill is an accounting artefact. Cost per order, per active user, per model inference or per tenancy is a decision tool. Unit economics connect engineering choices to business outcomes and reveal whether scale is improving or eroding margin.",
          "Building those measures requires tagging discipline, allocation models and a shared definition of the unit. It is unglamorous and highly effective."
        ]
      },
      {
        "heading": "Make it visible, then make it owned",
        "paragraphs": [
          "Showback — even without chargeback — changes conversations. When product teams see the run-rate of their services alongside reliability and delivery metrics, cost becomes a design input.",
          "The goal is not to minimise spend. It is to spend deliberately on the things that create value and stop paying for accidental complexity."
        ]
      }
    ]
  },
  {
    "id": "advanced-engineering-lab",
    "category": "news-updates",
    "title": "Constellion opens its Advanced Engineering lab in Bengaluru",
    "excerpt": "A new space for connected products, industrial AI and digital twin engineering — built with our clients, not just for them.",
    "date": "2026-08-12",
    "dateLabel": "12 Aug 2026",
    "readTime": "3 min read",
    "author": "Constellion Newsroom",
    "tone": "slate",
    "takeaways": [
      "The lab brings OT, embedded and AI engineering into one team.",
      "Client workshops and proof-of-value sprints run on-site.",
      "First focus areas: machine vision, twins and edge inference."
    ],
    "body": [
      {
        "heading": "A place to build physical-digital systems",
        "paragraphs": [
          "Constellion has opened an Advanced Engineering lab in Bengaluru, bringing together embedded engineers, controls specialists, data scientists and software engineers to work on connected products and industrial intelligence.",
          "The lab includes a hardware bench for device and protocol testing, an edge inference rack and a modelling workspace for digital twin and simulation work."
        ]
      },
      {
        "heading": "Built with clients",
        "paragraphs": [
          "The space is designed for joint engineering. Client teams can join workshops, proof-of-value sprints and commissioning rehearsals on-site, working with the same people who will deliver the programme.",
          "Initial focus areas include machine vision for inspection, digital twins for commissioning and edge inference for latency-sensitive operations."
        ]
      }
    ]
  },
  {
    "id": "cloud-platform-golden-paths",
    "category": "engineering-innovation",
    "title": "Golden paths without golden cages",
    "excerpt": "How to build an internal developer platform that teams choose to use — and keep using.",
    "date": "2026-07-30",
    "dateLabel": "30 Jul 2026",
    "readTime": "7 min read",
    "author": "Platform Engineering Practice",
    "tone": "slate",
    "takeaways": [
      "Adoption is the only honest platform metric.",
      "Golden paths should be easier, not mandatory.",
      "Treat platform teams as product teams, with users and research."
    ],
    "body": [
      {
        "heading": "The platform paradox",
        "paragraphs": [
          "Many internal platforms are built with genuine engineering skill and then quietly avoided. Teams route around them because the platform adds ceremony without removing work, or because it solves a problem the platform team imagines rather than the one delivery teams have.",
          "A platform succeeds when using it is visibly easier than not using it. That is a product problem before it is a technology problem."
        ]
      },
      {
        "heading": "Design the path around real work",
        "paragraphs": [
          "Start with the journey a team actually takes: create a service, get it to production, observe it, change it safely. Remove the slowest, most error-prone steps first — environment provisioning, pipeline setup, secrets, observability defaults.",
          "Publish paved roads with sane defaults and escape hatches. Teams should be able to leave the path when they have a reason, and return when they do not."
        ]
      },
      {
        "heading": "Measure adoption and friction",
        "paragraphs": [
          "Count active users, time to first deployment, change failure rate and the number of support requests per service. Talk to teams regularly. A platform with falling adoption is telling you something, even if it is technically excellent."
        ]
      },
      {
        "heading": "Fund it like a product",
        "paragraphs": [
          "Platform teams need a roadmap, a product manager and stable funding. Treating the platform as a side project produces a side-project experience, and delivery teams will build their own. The cost of that duplication is usually invisible until it is enormous."
        ]
      }
    ]
  }
]

export const insightCategories = [
  {
    "id": "technology-insights",
    "name": "Technology Insights",
    "short": "How emerging technology changes the way enterprises build, decide and operate.",
    "description": "Practical perspectives on the platforms, patterns and architectural choices shaping enterprise technology — written by the people who build them.",
    "tone": "violet"
  },
  {
    "id": "industry-perspectives",
    "name": "Industry Perspectives",
    "short": "Sector-specific views on the forces reshaping business and technology.",
    "description": "What is changing in financial services, manufacturing, healthcare, retail and beyond — and what it means for technology leaders making multi-year bets.",
    "tone": "cyan"
  },
  {
    "id": "engineering-innovation",
    "name": "Engineering & Innovation",
    "short": "Craft, architecture and the engineering choices behind systems that last.",
    "description": "Deep dives into how we design and build: platform architecture, AI engineering, reliability, security and the discipline of shipping at scale.",
    "tone": "amber"
  },
  {
    "id": "research-reports",
    "name": "Research & Reports",
    "short": "Original research and data on enterprise technology adoption and value.",
    "description": "Survey research, benchmarks and long-form studies on how organisations are adopting AI, modernising platforms and measuring technology value.",
    "tone": "rose"
  },
  {
    "id": "news-updates",
    "name": "News & Updates",
    "short": "Announcements, partnerships and news from across Constellion.",
    "description": "The latest from Constellion — new practices, partnerships, labs, people and the milestones that mark our growth.",
    "tone": "slate"
  }
]

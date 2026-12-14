export const caseStudies = [
  {
    "id": "digital-twin-commissioning",
    "client": "A global industrial manufacturer",
    "industry": "Manufacturing",
    "tags": [
      "Advanced Engineering",
      "Digital Twin"
    ],
    "metric": "42%",
    "metricLabel": "faster commissioning",
    "title": "A digital twin that cut commissioning time by 42%",
    "summary": "We built a real-time digital twin of a multi-line production facility, unifying OT and IT data so engineers could simulate changes before touching the plant.",
    "tone": "violet",
    "verticals": [
      "advanced-engineering-technologies",
      "data-engineering-intelligence"
    ],
    "challenge": [
      "A new multi-line production facility was approaching commissioning with an aggressive timeline. Every change on the plant floor carried a costly changeover, and engineering teams were discovering integration issues only once equipment was live.",
      "Process data sat across PLCs, historians and a new MES, with inconsistent tags and time alignment. There was no safe environment to rehearse changes before committing them to production."
    ],
    "approach": [
      {
        "title": "Model for the decision",
        "body": "We scoped the twin around commissioning decisions first: line balancing, changeover sequencing and control-logic verification. Only signals that influenced those decisions were modelled."
      },
      {
        "title": "Unify the OT/IT seam",
        "body": "A read-only edge gateway normalised PLC and historian data into a time-aligned event stream, with the production network segmented and untouched. A simulation environment mirrored control logic without connecting to live actuators."
      },
      {
        "title": "Rehearse before reality",
        "body": "Commissioning engineers ran scenarios against the twin, compared predicted and actual cycle times, and corrected logic and sequencing before each physical changeover. Calibration was tracked as a first-class metric."
      }
    ],
    "results": [
      {
        "value": "42%",
        "label": "faster commissioning",
        "note": "Across the first two lines compared with the baseline plan."
      },
      {
        "value": "17",
        "label": "issues caught before cutover",
        "note": "Control logic and sequencing defects found in simulation."
      },
      {
        "value": "6 wks",
        "label": "earlier start of production",
        "note": "Value unlocked by compressing the commissioning window."
      }
    ],
    "stack": [
      "OPC-UA",
      "MQTT",
      "Azure IoT",
      "TimescaleDB",
      "React",
      "Python"
    ],
    "quote": {
      "text": "For the first time we could argue about a change in a model instead of on the line. That changed the tempo of commissioning entirely.",
      "name": "Programme Director",
      "role": "Industrial manufacturing client"
    }
  },
  {
    "id": "unified-data-platform",
    "client": "A diversified financial services group",
    "industry": "Financial services",
    "tags": [
      "Data & Intelligence",
      "Cloud"
    ],
    "metric": "4 hrs",
    "metricLabel": "reporting cycle, down from 14 days",
    "title": "From 14 days to 4 hours: a unified data platform",
    "summary": "A governed lakehouse and near-real-time pipelines gave eleven business units one trusted view — and self-serve analytics for the first time.",
    "tone": "cyan",
    "verticals": [
      "data-engineering-intelligence",
      "cloud-platform-engineering"
    ],
    "challenge": [
      "Eleven business units each maintained their own reporting stack. Definitions of customer, product and revenue differed, and the group reporting cycle took fourteen days of manual reconciliation.",
      "Regulatory reporting depended on a small team who understood the exceptions. Self-service was impossible because nobody could tell which number was authoritative."
    ],
    "approach": [
      {
        "title": "Agree the semantics first",
        "body": "Before building pipelines, we ran a definition workshop series with finance, risk and business unit leads. A governed semantic layer captured shared definitions, owners and change policy."
      },
      {
        "title": "Build a governed lakehouse",
        "body": "A cloud-native lakehouse with automated ingestion, quality tests and lineage replaced point-to-point extracts. Critical data products were published with freshness and quality contracts."
      },
      {
        "title": "Make it usable",
        "body": "Curated marts and a certified dashboard set gave business teams self-service access, with a clear process for requesting and certifying new metrics."
      }
    ],
    "results": [
      {
        "value": "4 hrs",
        "label": "group reporting cycle",
        "note": "Down from 14 days of manual reconciliation."
      },
      {
        "value": "11",
        "label": "business units unified",
        "note": "On one governed platform and semantic layer."
      },
      {
        "value": "92%",
        "label": "critical data products owned",
        "note": "With named owners and service levels."
      }
    ],
    "stack": [
      "Databricks",
      "Azure Data Factory",
      "dbt",
      "Unity Catalog",
      "Power BI"
    ],
    "quote": {
      "text": "The technology was the easy part. Constellion made us agree on what our numbers mean — that is what changed the reporting cycle.",
      "name": "Group Chief Data Officer",
      "role": "Financial services client"
    }
  },
  {
    "id": "ai-care-assistant",
    "client": "A multi-site healthcare provider",
    "industry": "Healthcare",
    "tags": [
      "AI",
      "Experience"
    ],
    "metric": "65%",
    "metricLabel": "of routine queries resolved",
    "title": "An AI care assistant that gives clinicians time back",
    "summary": "A secure assistant integrated with scheduling and knowledge systems now resolves routine patient queries, with human escalation and full audit trails.",
    "tone": "amber",
    "verticals": [
      "bespoke-ai-solutions",
      "ai-transformation"
    ],
    "challenge": [
      "Front-desk and clinical support teams were fielding a high volume of repetitive queries: appointment changes, preparation instructions and prescription logistics. Response times varied by site and staff were spending hours on the phone.",
      "Any AI solution had to meet strict privacy requirements, avoid clinical advice, integrate with legacy scheduling systems and escalate safely when unsure."
    ],
    "approach": [
      {
        "title": "Bound the use case",
        "body": "We restricted the assistant to administrative and logistical queries, with explicit refusal and escalation patterns for anything clinical. The intended use and limits were documented and reviewed by clinical governance."
      },
      {
        "title": "Ground every answer",
        "body": "Responses were retrieval-grounded in approved knowledge and live scheduling data, with citations. Low-confidence answers routed to a human rather than being guessed."
      },
      {
        "title": "Integrate and observe",
        "body": "The assistant was embedded in existing channels, with full conversation audit, evaluation suites and weekly review of escalation reasons."
      }
    ],
    "results": [
      {
        "value": "65%",
        "label": "routine queries resolved",
        "note": "Without human intervention across pilot sites."
      },
      {
        "value": "3.1 hrs",
        "label": "saved per support agent weekly",
        "note": "Time redirected to complex patient support."
      },
      {
        "value": "100%",
        "label": "conversations auditable",
        "note": "With escalation and refusal paths logged."
      }
    ],
    "stack": [
      "Azure OpenAI",
      "Azure AI Search",
      "FHIR APIs",
      "Node.js",
      "PostgreSQL"
    ],
    "quote": {
      "text": "We were clear that it must never guess. The escalation design is why our clinicians trust it.",
      "name": "Chief Digital Officer",
      "role": "Healthcare client"
    }
  },
  {
    "id": "zero-trust-banking",
    "client": "A regional banking group",
    "industry": "Financial services",
    "tags": [
      "Cybersecurity",
      "Cloud"
    ],
    "metric": "60%",
    "metricLabel": "reduction in standing privileged access",
    "title": "Zero trust for a bank that could not pause",
    "summary": "An identity-first programme removed standing privilege, segmented critical workloads and gave the bank continuous evidence of control effectiveness.",
    "tone": "rose",
    "verticals": [
      "cybersecurity-data-resilience",
      "cloud-platform-engineering"
    ],
    "challenge": [
      "Years of acquisitions left the bank with multiple identity providers, broad standing administrator access and flat network segments between critical payment systems and general workloads.",
      "A regulatory review had raised findings on privileged access and recovery testing, and the bank needed demonstrable progress without disrupting customer services."
    ],
    "approach": [
      {
        "title": "Start with privilege",
        "body": "We consolidated administrative identities and replaced standing access with just-in-time elevation, session recording and approval workflows for the highest-risk systems."
      },
      {
        "title": "Segment what matters",
        "body": "Payment and core banking workloads were isolated behind policy-enforced boundaries, with service-to-service identity and brokered access replacing implicit network trust."
      },
      {
        "title": "Prove it continuously",
        "body": "Policy-as-code checks, access reviews and recovery exercises produced continuous evidence, replacing the annual audit scramble."
      }
    ],
    "results": [
      {
        "value": "60%",
        "label": "less standing privilege",
        "note": "Across production and platform administration."
      },
      {
        "value": "< 1 hr",
        "label": "detection to containment",
        "note": "Validated in live incident simulations."
      },
      {
        "value": "100%",
        "label": "critical services recovery-tested",
        "note": "With documented, repeatable runbooks."
      }
    ],
    "stack": [
      "Entra ID",
      "HashiCorp Vault",
      "Azure Policy",
      "Terraform",
      "Microsoft Sentinel"
    ],
    "quote": {
      "text": "The programme removed access we had assumed was necessary. Nothing customer-facing broke. That built credibility for the next phase.",
      "name": "Chief Information Security Officer",
      "role": "Banking client"
    }
  },
  {
    "id": "commerce-platform-rebuild",
    "client": "A national retail brand",
    "industry": "Retail",
    "tags": [
      "Product Engineering",
      "Cloud"
    ],
    "metric": "2.4x",
    "metricLabel": "faster page loads at peak",
    "title": "Rebuilding commerce for peak without stopping trade",
    "summary": "An incremental replatform moved a high-traffic retailer to a composable stack, lifting conversion and cutting release cycles from six weeks to daily.",
    "tone": "violet",
    "verticals": [
      "software-product-engineering",
      "cloud-platform-engineering"
    ],
    "challenge": [
      "A monolithic commerce platform struggled during seasonal peaks, with slow page loads and releases frozen for weeks around campaigns. The business wanted new experiences but the platform could not absorb change safely.",
      "A big-bang replatform was ruled out: the brand could not risk a peak season outage."
    ],
    "approach": [
      {
        "title": "Strangle, don’t replace",
        "body": "We extracted catalogue, search and checkout capability behind APIs one domain at a time, running old and new paths in parallel with traffic shifting controlled by feature flags."
      },
      {
        "title": "Design for peak",
        "body": "A composable front end with edge caching, image optimisation and graceful degradation was load-tested against three times expected peak traffic."
      },
      {
        "title": "Change how releases work",
        "body": "Trunk-based development, automated regression and progressive delivery replaced the release freeze culture, with observability tied to conversion and revenue."
      }
    ],
    "results": [
      {
        "value": "2.4x",
        "label": "faster peak page loads",
        "note": "Measured at the 95th percentile during seasonal peak."
      },
      {
        "value": "+18%",
        "label": "mobile conversion",
        "note": "Within two months of the new experience launching."
      },
      {
        "value": "Daily",
        "label": "production releases",
        "note": "Down from a six-week release cycle."
      }
    ],
    "stack": [
      "Next.js",
      "Commercetools",
      "Algolia",
      "Azure",
      "Playwright"
    ],
    "quote": {
      "text": "We swapped the engine while the car was moving. The incremental approach is the only reason we got through peak.",
      "name": "VP Digital",
      "role": "Retail client"
    }
  },
  {
    "id": "market-entry-distribution",
    "client": "A European industrial technology vendor",
    "industry": "Technology",
    "tags": [
      "Technology Distribution",
      "Market Entry"
    ],
    "metric": "90 days",
    "metricLabel": "to first qualified pipeline",
    "title": "A route into India in ninety days",
    "summary": "We designed market entry, recruited channel partners and built technical pre-sales capability for an industrial technology vendor new to the region.",
    "tone": "cyan",
    "verticals": [
      "technology-distribution-solutions",
      "advanced-engineering-technologies"
    ],
    "challenge": [
      "A European industrial technology vendor had strong products and reference customers in Europe, but no presence, pipeline or partner network in India. Direct sales would take years to build.",
      "The market was price-sensitive and relationship-driven, with complex procurement and a need for local technical support that the vendor could not provide remotely."
    ],
    "approach": [
      {
        "title": "Validate the market",
        "body": "We assessed segment demand, competitive positioning and pricing, then selected two beachhead segments where the product’s differentiation was clearest."
      },
      {
        "title": "Build the channel",
        "body": "We recruited and enabled partners with certification, deal registration and joint pipeline reviews, supported by technical pre-sales from our own engineering teams."
      },
      {
        "title": "Prove value in the field",
        "body": "Structured proof-of-value engagements gave prospects a local reference path, while a support model handled deployment and lifecycle needs."
      }
    ],
    "results": [
      {
        "value": "90 days",
        "label": "to first qualified pipeline",
        "note": "Across two beachhead segments."
      },
      {
        "value": "7",
        "label": "enabled channel partners",
        "note": "With certified pre-sales and support capability."
      },
      {
        "value": "3",
        "label": "reference deployments",
        "note": "Live within the first year."
      }
    ],
    "stack": [
      "Market assessment",
      "Channel enablement",
      "Technical pre-sales",
      "Lifecycle support"
    ],
    "quote": {
      "text": "They did not just introduce us to partners. They could architect and support the solution, which is what closed the first deals.",
      "name": "Regional Sales Director",
      "role": "Industrial technology vendor"
    }
  }
]

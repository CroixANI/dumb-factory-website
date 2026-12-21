registerLocale({
  "title": "Dumb Factory — From issue to pull request",
  "how": "How it works",
  "intro": "Turn GitHub issues into pull requests. Run local AI coding agents in parallel, automate reviews and decide when to merge.",
  "tryRisk": "Explore the risk concept ↓",
  "concept": "Available today · Human-controlled merges",
  "workflowLabel": "01 / WORKFLOW · EXAMPLE #142",
  "workflowTitle": "Follow an issue",
  "featuresLabel": "02 / FEATURES",
  "featuresTitle": "Available today and planned features",
  "custom": "Planned for 0.1.0. JSON blueprints will let you define stages and human approval steps.",
  "assessment": "Research for 0.1.x. The simulator illustrates how a risk score could inform review.",
  "merge": "Concept only. The factory never merges a pull request. A person makes the final decision.",
  "dashboard": "Available today. Track parallel work, run times and reported token usage and costs.",
  "riskLabel": "03 / CHANGE RISK · CONCEPT SIMULATOR",
  "riskTitle": "How could risk guide a merge decision?",
  "riskNote": "These scores, thresholds and actions are hypothetical. No released version makes merge decisions.",
  "score": "Change risk",
  "lower": "Auto-merge below",
  "upper": "Human review above",
  "reset": "↺ Reset thresholds and score",
  "dashboardLabel": "04 / DASHBOARD · ILLUSTRATIVE DATA",
  "dashboardTitle": "What are the agents working on?",
  "light": "Switch to light mode",
  "faq": "Frequently asked questions",
  "q1": "Does every pull request need a human review?",
  "a1": "The factory never merges a PR. Maintainers decide when to merge under their repository rules.",
  "q2": "What happens exactly at a threshold?",
  "a2": "In this demo, both thresholds belong to the middle range. With thresholds of 30 and 69, scores up to 29 allow auto-merge and scores of 70 or more require human review.",
  "q3": "Can I change the order of the steps?",
  "a3": "The current workflow has a fixed order. Configurable JSON blueprints are planned for 0.1.0.",
  "q4": "Is this live project data?",
  "a4": "No. The dashboard shows a sample run. Actions on this page do not change a repository or start agents.",
  "example": "Example workflow",
  "top": "Back to top ↑",
  "illustration": "Isometric factory with a task conveyor belt",
  "slogan": "Smart agents. Simple rules.",
  "workflows": "Custom Workflows",
  "auto": "Autonomous Merge",
  "panel": "Dashboard",
  "slots": "03 slots",
  "language": "English",
  "dark": "Switch to dark mode",
  "restart": "Start over ↺",
  "next": "Next →",
  "decisions": [
    "Automatic merge",
    "Additional check",
    "Human review"
  ],
  "reasons": [
    "Risk is below {low}. The factory can merge this PR automatically.",
    "Risk is between {low} and {high}, inclusive. In this example, an agent checks the changes again.",
    "Risk exceeds {high}. The merge is on hold until a person reviews the changes."
  ],
  "flow": [
    [
      "Issue",
      "Limit request retries",
      "GitHub issue #142 goes to a free slot. The client should retry a request to an unavailable service at most three times."
    ],
    [
      "Coding",
      "The agent adds a retry limit",
      "The agent updates the client and writes a test. After the third failed retry, the client must return an error."
    ],
    [
      "Review",
      "Review pull request #58",
      "The agent checks that the initial request does not count as a retry. The client can contact the service four times in total."
    ],
    [
      "Decision",
      "A maintainer reviews the result",
      "A person inspects the diff and checks CI before deciding whether to merge."
    ],
    [
      "Merge",
      "The changes reach main",
      "The maintainer merges PR #58 on GitHub. The factory observes the result."
    ]
  ],
  "views": [
    [
      "Active Slots",
      "Slot|Issue|Task|Agent|Stage",
      "01|#142|Add retry budget|Codex|● Coding",
      "02|#141|Typed config loader|Claude|● Review",
      "03|#145|Parallel archive export|Antigravity|● Coding"
    ],
    [
      "Run History",
      "Issue|PR|Duration|Cost|Result",
      "#139|#57|04:12|$0.48|✓ Merged",
      "#136|#55|05:01|$0.39|✓ Merged",
      "#134|#54|06:30|$0.71|Human Review"
    ],
    [
      "Workflow",
      "Issue|Coding|Review|Decision|Merge",
      "#142|Running|—|—|—",
      "#141|✓|Running|—|—",
      "#139|✓|✓|Human|✓ Merged"
    ],
    [
      "Usage & Cost",
      "Run|Input|Output|Cost",
      "#139|212K|9.8K|$0.48",
      "#136|188K|8.1K|$0.39",
      "#134|301K|12.7K|$0.71"
    ],
    [
      "Run Details",
      "Slot 01 · #142|Event|Status",
      "10:45:00|Read issue|✓ Done",
      "10:45:08|Inspect fetch client|✓ Done",
      "10:45:26|Edit retry logic|● Running"
    ]
  ]
})

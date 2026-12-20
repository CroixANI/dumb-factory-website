registerLocale({
  "title": "Dumb Factory — From issue to merge",
  "how": "How it works",
  "intro": "From GitHub issue to merge. You define the workflow and set the risk limit for automatic merges. AI agents write the code and review the changes.",
  "tryRisk": "Try Change Risk　↓",
  "concept": "Product concept · Auto-merge in development",
  "workflowLabel": "01 / WORKFLOW　 ·　 DEMO #142",
  "workflowTitle": "Follow an issue",
  "featuresLabel": "02 / FEATURES",
  "featuresTitle": "Your team sets the rules",
  "custom": "Build your own workflow. Start a new feature with a planning step, or start a bug fix with a failing test.",
  "assessment": "The risk score determines what happens next for each pull request. Set thresholds that fit your project.",
  "merge": "Let the factory merge low-risk changes. High-risk pull requests stay open until someone reviews them.",
  "dashboard": "Track parallel tasks on static dashboard pages. Compare run times, token usage and costs.",
  "riskLabel": "03 / CHANGE RISK　 ·　 INTERACTIVE DEMO",
  "riskTitle": "When can the factory merge on its own?",
  "riskNote": "Adjust the score and both thresholds. The 0–100 scale and the extra check in the middle range are examples.",
  "score": "Change risk",
  "lower": "Auto-merge below",
  "upper": "Human review above",
  "reset": "↺ Reset thresholds and score",
  "dashboardLabel": "04 / DASHBOARD　 ·　 SAMPLE DATA",
  "dashboardTitle": "What are the agents working on?",
  "light": "Switch to light mode",
  "faq": "Frequently asked questions",
  "q1": "Does every pull request need a human review?",
  "a1": "No. The planned auto-merge feature will let the factory merge changes below the lower risk threshold. Above the upper threshold, a person must decide.",
  "q2": "What happens exactly at a threshold?",
  "a2": "In this demo, both thresholds belong to the middle range. With thresholds of 30 and 69, scores up to 29 allow auto-merge and scores of 70 or more require human review.",
  "q3": "Can I change the order of the steps?",
  "a3": "Custom workflows are planned. Issue #142 shows one possible sequence.",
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
      "Change Risk",
      "Risk score of 24 out of 100",
      "The auto-merge threshold in this example is 30. A score of 24 is below that limit, so no human review is required."
    ],
    [
      "Merge",
      "The changes reach main",
      "The factory merges PR #58 into main. Try the simulator below to see how different thresholds would affect the decision."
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
      "Issue|Coding|Review|Risk|Merge",
      "#142|Running|—|—|—",
      "#141|✓|Running|—|—",
      "#139|✓|✓|18|✓ Merged"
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

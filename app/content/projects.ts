import type { Project } from "./types.ts";

/*
 * Every statement here comes from the October, November and December 2026 audits: the time tracker's
 * source and dated backups, and commit logs exported from each repository.
 * Professional projects use generic titles because their code is private.
 * Keep it skimmable: taglines under ~10 words, one line per milestone field.
 * Do not add results, dates or features that aren't backed by that evidence.
 */

export const projects: Project[] = [
  {
    "slug": "wais",
    "title": "WAIS",
    "kind": "personal",
    "tagline": "A private money manager, with its own public website.",
    "period": "Nov 2026 to now",
    "problem": "I wanted a money tracker where all my data stays on my own phone, and nothing else I tried would promise that.",
    "overview": "Tracks spending, income, accounts, budgets, events and savings goals, with home screen widgets and a prepared Excel export. Everything is stored on the device: no account, no server, no ads. It has its own landing page and privacy policy.",
    "role": "Sole developer",
    "stack": [
      "Flutter",
      "Dart",
      "Riverpod",
      "Drift (SQLite)",
      "fl_chart",
      "Kotlin and SwiftUI (widgets)"
    ],
    "integrations": [
      "Face ID and fingerprint lock",
      "Local notifications",
      "Android and iOS home screen widgets",
      "Frankfurter exchange rates"
    ],
    "stats": [
      {
        "value": "61 ms → 2 ms",
        "label": "to update the home screen widgets with 10,000 entries saved",
        "source": "Measured on 30 Nov 2026"
      },
      {
        "value": "58",
        "label": "automated test files",
        "source": "The project's test folder"
      },
      {
        "value": "1",
        "label": "online lookup allowed, for exchange rates; a test fails if anything else tries",
        "source": "The network guard test"
      }
    ],
    "phases": [
      {
        "title": "Foundations",
        "period": "9 Nov 2026",
        "summary": "Database, accounts and transactions on day one.",
        "milestones": [
          {
            "id": "ws-foundation",
            "title": "Project setup and local database",
            "date": "2026-11-09",
            "ref": "c3db0bb",
            "refKind": "commit",
            "change": "Navigation shell, theme, database schema and seed data.",
            "significance": "Data lives on the phone from the first build.",
            "verification": "commit"
          },
          {
            "id": "ws-accounts",
            "title": "Accounts and card billing cycles",
            "date": "2026-11-09",
            "ref": "3856071",
            "refKind": "commit",
            "change": "Accounts and categories, with credit-card billing cycles.",
            "significance": "Balances come from transactions, not typed-in totals.",
            "verification": "commit"
          },
          {
            "id": "ws-transactions",
            "title": "Add and edit transactions",
            "date": "2026-11-09",
            "ref": "7d0e623",
            "refKind": "commit",
            "change": "A form for entering and editing transactions.",
            "significance": "The screen everything else builds on.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "Reports and safety",
        "period": "10 Nov 2026",
        "summary": "Charts, export, backup and a lock.",
        "milestones": [
          {
            "id": "ws-stats",
            "title": "Stats tab with chart and budgets",
            "date": "2026-11-10",
            "ref": "5388d21",
            "refKind": "commit",
            "change": "Category chart, budget progress and notes views.",
            "significance": "Shows where the money goes at a glance.",
            "verification": "commit"
          },
          {
            "id": "ws-export",
            "title": "Excel and CSV export",
            "date": "2026-11-10",
            "ref": "a1b2bd1",
            "refKind": "commit",
            "change": "Export transactions to Excel or CSV.",
            "significance": "The data stays portable.",
            "verification": "commit"
          },
          {
            "id": "ws-backup",
            "title": "Backup, restore and reset",
            "date": "2026-11-10",
            "ref": "a14250c",
            "refKind": "commit",
            "change": "Backup to a zip file, restore from it, or reset.",
            "significance": "No server means the user owns their backups.",
            "verification": "commit"
          },
          {
            "id": "ws-lock",
            "title": "Passcode and biometric lock",
            "date": "2026-11-10",
            "ref": "3c71ed2",
            "refKind": "commit",
            "change": "Passcode lock with Face ID or fingerprint.",
            "significance": "Money data stays private on a shared phone.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "Beyond the basics",
        "period": "12–14 Nov 2026",
        "summary": "Events, foreign currency and a guided tour.",
        "milestones": [
          {
            "id": "ws-fx",
            "title": "Planned events and foreign-currency payments",
            "date": "2026-11-12",
            "ref": "b8c9b1d",
            "refKind": "commit",
            "change": "Budgeted events, and payments entered in other currencies.",
            "significance": "Trips and foreign spending are tracked properly.",
            "verification": "commit"
          },
          {
            "id": "ws-sample",
            "title": "A full year of sample data",
            "date": "2026-11-12",
            "ref": "e8d6a46",
            "refKind": "commit",
            "change": "Debug sample data covering every feature.",
            "significance": "Every screen can be tested with realistic volume.",
            "verification": "commit"
          },
          {
            "id": "ws-tour",
            "title": "Interactive app tour",
            "date": "2026-11-14",
            "ref": "8ab56f8",
            "refKind": "commit",
            "change": "A guided tour, always available under More.",
            "significance": "New users learn the app inside the app.",
            "verification": "commit"
          },
          {
            "id": "ws-light",
            "title": "Light theme",
            "date": "2026-11-14",
            "ref": "b5b0a59",
            "refKind": "commit",
            "change": "A light theme beside the original dark one.",
            "significance": "The theme system was ready for it from day one.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "Everyday speed",
        "period": "19–24 Nov 2026",
        "summary": "Faster entry and goals tied to real accounts.",
        "milestones": [
          {
            "id": "ws-calc",
            "title": "Calculator keypad and formulas",
            "date": "2026-11-19",
            "ref": "1560ea0",
            "refKind": "commit",
            "change": "Amount fields take formulas such as 120 + 45.50 or 300 ÷ 4.",
            "significance": "No switching apps to split a bill.",
            "verification": "commit"
          },
          {
            "id": "ws-goal-link",
            "title": "Savings goals linked to accounts",
            "date": "2026-11-24",
            "ref": "84614c5",
            "refKind": "commit",
            "change": "A goal can follow the balance of an account.",
            "significance": "Progress comes from real money, not a typed-in number.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "Home screen widgets",
        "period": "26 Nov 2026",
        "summary": "Android and iPhone widgets, plus store pictures.",
        "milestones": [
          {
            "id": "ws-widgets-android",
            "title": "Android home screen widgets",
            "date": "2026-11-26",
            "ref": "248eb1a",
            "refKind": "commit",
            "change": "Today and streak, month budget, savings goal and quick add.",
            "significance": "The app hands over finished figures, so the widget code never touches the database.",
            "verification": "commit"
          },
          {
            "id": "ws-widgets-ios",
            "title": "iPhone home screen and lock screen widgets",
            "date": "2026-11-26",
            "ref": "5f4b589",
            "refKind": "commit",
            "change": "A WidgetKit extension sharing figures through an App Group.",
            "significance": "The same widgets on a second platform, in a second language (SwiftUI).",
            "verification": "commit"
          },
          {
            "id": "ws-store-art",
            "title": "Store screenshots and marketing posters",
            "date": "2026-11-26",
            "ref": "fea1129",
            "refKind": "commit",
            "change": "Scripts that retake screenshots and draw posters from them.",
            "significance": "Store images are regenerated, not redrawn by hand.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "Ready for long histories",
        "period": "27–30 Nov 2026",
        "summary": "Quiet-account alerts, speed on big data and a prepared workbook.",
        "milestones": [
          {
            "id": "ws-quiet",
            "title": "Alerts for accounts that have gone quiet",
            "date": "2026-11-27",
            "ref": "6c0ae16",
            "refKind": "commit",
            "change": "Optional notifications when an account has had no activity for a chosen number of days.",
            "significance": "Planned by a pure function with its own tests.",
            "verification": "commit"
          },
          {
            "id": "ws-fast",
            "title": "One-pass history for 10,000 entries",
            "date": "2026-11-30",
            "ref": "17ba4c3",
            "refKind": "commit",
            "change": "Replaced repeated scans of every transaction with one pass.",
            "significance": "Widget update went from 61 ms to 2 ms and milestones from 97 ms to 2 ms on 10,000 entries.",
            "verification": "commit"
          },
          {
            "id": "ws-workbook",
            "title": "Prepared Excel workbook export",
            "date": "2026-11-30",
            "ref": "819417c",
            "refKind": "commit",
            "change": "Exports a workbook with insights, using a small .xlsx writer written for the app.",
            "significance": "The export is useful on its own, not a bare table.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "Release and website",
        "period": "30 Nov 2026",
        "summary": "A privacy promise the build enforces, and a public site.",
        "milestones": [
          {
            "id": "ws-network-guard",
            "title": "A test that guards the privacy promise",
            "date": "2026-11-30",
            "ref": "07f4e14",
            "refKind": "commit",
            "change": "Only the exchange-rate lookup may use the network; a test fails if other code or a tracking package does.",
            "significance": "The privacy policy stays true as the code changes.",
            "verification": "commit"
          },
          {
            "id": "ws-release-id",
            "title": "Android release identity",
            "date": "2026-11-30",
            "ref": "fa838d9",
            "refKind": "commit",
            "change": "The app is published under its own package name.",
            "significance": "Release builds are ready for upload.",
            "verification": "commit"
          },
          {
            "id": "ws-policy",
            "title": "Privacy policy as a web page",
            "date": "2026-11-30",
            "ref": "537a84d",
            "refKind": "commit",
            "change": "The policy is published at its own address, for store listings.",
            "significance": "A plain, public statement of what the app does with data.",
            "verification": "commit"
          },
          {
            "id": "ws-landing",
            "title": "Landing page for WAIS",
            "date": "2026-11-30",
            "ref": "d133ba5",
            "refKind": "commit",
            "change": "A single-page site: features, workbook, screen gallery and privacy section.",
            "significance": "The product has a public face, live at wais.rlx-dev.com.",
            "verification": "commit"
          }
        ]
      }
    ],
    "sourceNote": "Personal project. Source code is private for now. The website and privacy policy are public.",
    "outcome": "Ships as a real product: widgets, a prepared Excel workbook, a public website and a privacy policy.",
    "website": {
      "url": "https://wais.rlx-dev.com/",
      "label": "Visit the WAIS website",
      "privacyUrl": "https://wais.rlx-dev.com/privacy.html"
    }
  },
  {
    "slug": "time-tracker",
    "title": "Gitsheet",
    "kind": "personal",
    "tagline": "Turns git commits into ready-to-paste NetSuite timesheets.",
    "period": "Aug 2026 to now",
    "problem": "Logging a month of work in NetSuite took 2–3 days of digging through commits.",
    "overview": "Originally the Git to NetSuite Time Tracker, renamed Gitsheet in November. It opens with a short startup screen, finds new repositories and scans them on its own, then groups my commits by day and project and writes the timesheet text. Runs locally with zero dependencies, and has an optional read-only connector so Claude can draft a monthly report.",
    "role": "Sole developer",
    "stack": [
      "Python",
      "Git",
      "Vanilla JavaScript",
      "CSS",
      "Bash",
      "MCP (optional server)"
    ],
    "integrations": [
      "AppleScript",
      "NetSuite (copy and paste)",
      "Claude, through a read-only MCP server"
    ],
    "stats": [
      {
        "value": "2–3 days → 3–4 hours",
        "label": "to log a month of work in NetSuite, by my own estimate",
        "source": "My own estimate, before and after the tool"
      },
      {
        "value": "0",
        "label": "third-party packages, only Python and plain browser JavaScript",
        "source": "Python standard library and plain browser JavaScript"
      },
      {
        "value": "4",
        "label": "read-only tools that let Claude draft the monthly report",
        "source": "The MCP server"
      }
    ],
    "phases": [
      {
        "title": "A shared engine with two front doors",
        "period": "25 Aug 2026",
        "summary": "One engine powers a command line and a web page.",
        "milestones": [
          {
            "id": "tt-engine",
            "title": "Commit engine and sync state",
            "date": "2026-08-25",
            "ref": "first build",
            "refKind": "build",
            "change": "Reads commits on every branch and tracks which are logged.",
            "significance": "Logging part of a backlog never skips or double-counts work.",
            "verification": "code"
          },
          {
            "id": "tt-launcher",
            "title": "Double-click launcher that tidies up after itself",
            "date": "2026-08-25",
            "ref": "2026-08-25f",
            "refKind": "build",
            "change": "Double-click to start; closing the tab shuts it down cleanly.",
            "significance": "Tells a closed tab from a refresh without guessing.",
            "verification": "tested"
          }
        ]
      },
      {
        "title": "Finding the right work quickly",
        "period": "25–31 Aug 2026",
        "summary": "Find the right commits fast.",
        "milestones": [
          {
            "id": "tt-find-commit",
            "title": "Find a starting commit by hash or message",
            "date": "2026-08-27",
            "ref": "README, 27 Aug",
            "refKind": "build",
            "change": "Pick a starting commit by hash or message, with an activity chart.",
            "significance": "Quick setup, even on repos with long histories.",
            "verification": "code"
          },
          {
            "id": "tt-date-filter",
            "title": "Date filters that respect my timezone",
            "date": "2026-08-27",
            "ref": "README, 27 Aug",
            "refKind": "build",
            "change": "Week, month and custom filters in local time.",
            "significance": "Commits never land on the wrong day.",
            "verification": "code"
          }
        ]
      },
      {
        "title": "Summaries for daily tracking",
        "period": "31 Aug 2026",
        "summary": "Daily summaries in one click.",
        "milestones": [
          {
            "id": "tt-summaries",
            "title": "Rule-based daily summaries",
            "date": "2026-08-31",
            "ref": "2026-08-31d",
            "refKind": "build",
            "change": "One-click daily summaries, six items at a time.",
            "significance": "Kilobytes of commit text become a few lines.",
            "verification": "code"
          }
        ]
      },
      {
        "title": "History and control",
        "period": "2 Sep 2026",
        "summary": "Three builds, each verified.",
        "milestones": [
          {
            "id": "tt-selected-summary",
            "title": "Sort order and summaries of chosen commits",
            "date": "2026-09-02",
            "ref": "2026-09-02",
            "refKind": "build",
            "change": "Sort order, plus summaries of hand-picked commits.",
            "significance": "One summary engine serves both views.",
            "verification": "diff"
          },
          {
            "id": "tt-synced-view",
            "title": "A permanent record of logged work",
            "date": "2026-09-02",
            "ref": "2026-09-02b",
            "refKind": "build",
            "change": "A permanent, read-only history of logged work.",
            "significance": "Every past entry stays checkable.",
            "verification": "diff"
          },
          {
            "id": "tt-compact",
            "title": "Clean-up on request",
            "date": "2026-09-02",
            "ref": "2026-09-02c",
            "refKind": "build",
            "change": "Clean-up runs only on request, and explains any refusal.",
            "significance": "Nothing is ever deleted silently.",
            "verification": "diff"
          }
        ]
      },
      {
        "title": "Hardening before going public",
        "period": "9 Oct 2026",
        "summary": "Two audit findings fixed before publishing.",
        "milestones": [
          {
            "id": "tt-hardening",
            "title": "Request checks and a branch-safe clean-up",
            "date": "2026-10-09",
            "ref": "2026-10-09",
            "refKind": "build",
            "change": "Blocks requests from other websites; clean-up is branch-safe.",
            "significance": "Two audit findings fixed before the code goes public.",
            "verification": "tested"
          }
        ]
      },
      {
        "title": "Gitsheet 1.0: a redesign and a new name",
        "period": "6 Nov 2026",
        "summary": "A new look, a startup screen, and a rename.",
        "milestones": [
          {
            "id": "tt-redesign",
            "title": "Interface redesign",
            "date": "2026-11-06",
            "ref": "1.0.0",
            "refKind": "build",
            "change": "Aligned repository table, stats strip, search, filter bar, one-line commits, expand and collapse all, and light and dark themes.",
            "significance": "A long list of repositories and commits stays quick to scan.",
            "verification": "code"
          },
          {
            "id": "tt-startup",
            "title": "Startup screen that gets things ready",
            "date": "2026-11-06",
            "ref": "1.0.0",
            "refKind": "build",
            "change": "A splash with progress steps loads settings, finds new repositories and scans them, then fades out. Cards rise in one after another, and reduced-motion settings are respected.",
            "significance": "It opens on today's commits, not an empty page, and new repositories start clean so there is no backlog.",
            "verification": "code"
          },
          {
            "id": "tt-memos",
            "title": "Copy several memos at once",
            "date": "2026-11-06",
            "ref": "1.0.0",
            "refKind": "build",
            "change": "Tick commits or drag across rows, then copy numbered memos with one click or Cmd/Ctrl+C. Selections survive filter and sort changes.",
            "significance": "A day's entries move into NetSuite in one paste.",
            "verification": "code"
          },
          {
            "id": "tt-archive",
            "title": "Pause, archive and restore",
            "date": "2026-11-06",
            "ref": "1.0.0",
            "refKind": "build",
            "change": "Pausing skips a repository for now. Archiving shelves projects I never track, with Restore and Undo.",
            "significance": "Nothing is deleted, and the lists stay short.",
            "verification": "code"
          },
          {
            "id": "tt-shareable",
            "title": "Code and personal data kept apart",
            "date": "2026-11-06",
            "ref": "1.0.0",
            "refKind": "build",
            "change": "Code, UI files and personal data now live in separate folders, with atomic saves and a release script that leaves private data out.",
            "significance": "Safe to hand a copy to another developer.",
            "verification": "code"
          }
        ]
      },
      {
        "title": "Letting Claude read the commits",
        "period": "27 Nov 2026",
        "summary": "A read-only connector for monthly reports.",
        "milestones": [
          {
            "id": "tt-mcp",
            "title": "Read-only MCP server and a monthly report command",
            "date": "2026-11-27",
            "ref": "Unreleased, 27 Nov",
            "refKind": "build",
            "change": "Four tools let Claude list repositories and read pending or synced commits. A slash command drafts the month's report, with durations left blank.",
            "significance": "It can never mark anything synced or change state, so the report is safe to generate.",
            "verification": "code"
          }
        ]
      }
    ],
    "sourceNote": "Personal project. The source will be linked here once it is under version control with personal paths removed.",
    "outcome": "Monthly time logging cut from 2–3 days to 3–4 hours (my estimate)."
  },
  {
    "slug": "sweltrack",
    "title": "SwelTrack",
    "kind": "personal",
    "tagline": "HR and payroll built for Philippine payroll rules.",
    "period": "Jul 2026",
    "problem": "Generic HR tools handle Philippine payroll poorly: premiums, benefits and time corrections.",
    "overview": "Leave, schedules, rosters, time records, payroll runs and payslips, with SSS, PhilHealth, Pag-IBIG and BIR remittances built in and each company's data kept separate.",
    "role": "Sole developer",
    "stack": [
      "Laravel",
      "Livewire",
      "Alpine.js",
      "Tom Select"
    ],
    "integrations": [],
    "stats": [
      {
        "value": "4",
        "label": "government remittances tracked: SSS, PhilHealth, Pag-IBIG and BIR",
        "source": "The app's payroll dashboard"
      },
      {
        "value": "2",
        "label": "kinds of premium pay pinned down by tests: holiday and rest day",
        "source": "The app's test suite"
      },
      {
        "value": "1",
        "label": "approved path for correcting a time record, always audited",
        "source": "The time-record corrections module"
      }
    ],
    "phases": [
      {
        "title": "Foundations and leave",
        "period": "1 Jul 2026",
        "summary": "Setup, leave and the first payroll rule.",
        "milestones": [
          {
            "id": "sw-leave",
            "title": "Leave management module",
            "date": "2026-07-01",
            "ref": "bb85e97",
            "refKind": "commit",
            "change": "Leave requests and approvals with tracked balances.",
            "significance": "Set the pattern the rest of the system follows.",
            "verification": "commit"
          },
          {
            "id": "sw-daily-rate",
            "title": "Correct daily rate calculation",
            "date": "2026-07-01",
            "ref": "b7af22f",
            "refKind": "commit",
            "change": "Daily rates now annualise monthly pay first.",
            "significance": "Every payroll figure depends on this number.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "Time, schedules and corrections",
        "period": "1–10 Jul 2026",
        "summary": "Schedules, time records and corrections.",
        "milestones": [
          {
            "id": "sw-schedules",
            "title": "Work schedules with bulk assignment",
            "date": "2026-07-01",
            "ref": "b338df5",
            "refKind": "commit",
            "change": "Create schedules and assign them in bulk.",
            "significance": "The baseline attendance and premiums are measured against.",
            "verification": "commit"
          },
          {
            "id": "sw-corrections",
            "title": "Priced time-record corrections",
            "date": "2026-07-09",
            "ref": "a00151e",
            "refKind": "commit",
            "change": "One priced, approved path for time-record corrections.",
            "significance": "Changes to pay are always audited.",
            "verification": "commit"
          },
          {
            "id": "sw-routing",
            "title": "Self-service request routing",
            "date": "2026-07-08",
            "ref": "4db9974",
            "refKind": "commit",
            "change": "Requests route to the right approver automatically.",
            "significance": "Approval rules live in one place.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "Payroll rules and billing",
        "period": "3–8 Jul 2026",
        "summary": "Premiums, benefits and billing.",
        "milestones": [
          {
            "id": "sw-premiums",
            "title": "Tested holiday and rest-day premiums",
            "date": "2026-07-08",
            "ref": "c8e12b2",
            "refKind": "commit",
            "change": "Tests pin down holiday and rest-day premiums.",
            "significance": "Pay rules that are easy to get wrong stay right.",
            "verification": "commit"
          },
          {
            "id": "sw-billing",
            "title": "Plans and purchasable add-ons",
            "date": "2026-07-03",
            "ref": "f80594e",
            "refKind": "commit",
            "change": "Purchasable add-ons on top of subscription plans.",
            "significance": "Features can be sold separately.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "Security hardening",
        "period": "12 Jul 2026",
        "summary": "Tenant isolation, sessions and passwords.",
        "milestones": [
          {
            "id": "sw-tenant",
            "title": "Tenant isolation and duplicate-run protection",
            "date": "2026-07-12",
            "ref": "0d90ee1",
            "refKind": "commit",
            "change": "Blocks cross-company data tampering and duplicate payroll runs.",
            "significance": "Prevents the failures that cost real money.",
            "verification": "commit"
          },
          {
            "id": "sw-auth",
            "title": "Stronger passwords and policy-based authorisation",
            "date": "2026-07-12",
            "ref": "de1d3a5",
            "refKind": "commit",
            "change": "Stronger passwords; authorisation moved into Laravel policies.",
            "significance": "Access rules sit next to what they protect.",
            "verification": "commit"
          }
        ]
      }
    ],
    "sourceNote": "Personal project. Source code is private for now.",
    "outcome": "Multi-tenant payroll with tested premium rules, policy-based access and per-company data isolation."
  },
  {
    "slug": "taskforge",
    "title": "TaskForge",
    "kind": "personal",
    "tagline": "Manages Windows scheduled tasks from simple JSON files.",
    "period": "Apr 2026",
    "problem": "Setting up Windows scheduled tasks by hand is slow and hard to repeat.",
    "overview": "Each JSON profile defines one task. TaskForge creates, updates and removes the matching Windows tasks, and running it twice never creates duplicates.",
    "role": "Sole developer",
    "stack": [
      "Python"
    ],
    "integrations": [
      "Windows Task Scheduler",
      "PowerShell"
    ],
    "stats": [
      {
        "value": "1",
        "label": "JSON profile defines each task, from creation to removal",
        "source": "How the tool is designed"
      },
      {
        "value": "0",
        "label": "duplicate tasks when a profile is applied again",
        "source": "How the tool is designed"
      },
      {
        "value": "0",
        "label": "passwords stored for tasks that run as SYSTEM",
        "source": "The SYSTEM account fallback"
      }
    ],
    "phases": [
      {
        "title": "Core and tests",
        "period": "13 Apr 2026",
        "summary": "Core engine and tests on day one.",
        "milestones": [
          {
            "id": "tf-core",
            "title": "Modular profile engine",
            "date": "2026-04-13",
            "ref": "30dfc3b",
            "refKind": "commit",
            "change": "A modular Python engine for profiles and task lifecycles.",
            "significance": "Each task definition stays readable and repeatable.",
            "verification": "commit"
          },
          {
            "id": "tf-tests",
            "title": "Unit test suite from day one",
            "date": "2026-04-13",
            "ref": "56bcc2a",
            "refKind": "commit",
            "change": "A unit test suite, added the same day as the core.",
            "significance": "Behaviour is pinned down before it touches a real machine.",
            "verification": "commit"
          },
          {
            "id": "tf-persistence",
            "title": "Safe first-run storage",
            "date": "2026-04-13",
            "ref": "7593557",
            "refKind": "commit",
            "change": "Creates its own storage folders on first run, with a test.",
            "significance": "Works on a fresh machine first time.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "Running as the right account",
        "period": "13–14 Apr 2026",
        "summary": "Run tasks as the right Windows account.",
        "milestones": [
          {
            "id": "tf-runas",
            "title": "Run-as accounts and logon types",
            "date": "2026-04-13",
            "ref": "f67cf26",
            "refKind": "commit",
            "change": "Tasks can run as a named Windows account.",
            "significance": "Automation gets exactly the permissions it needs.",
            "verification": "commit"
          },
          {
            "id": "tf-system",
            "title": "SYSTEM account fallback",
            "date": "2026-04-14",
            "ref": "0e62ce8",
            "refKind": "commit",
            "change": "Falls back to the SYSTEM account when none is given.",
            "significance": "Tasks register reliably without storing anyone's password.",
            "verification": "commit"
          }
        ]
      }
    ],
    "sourceNote": "Personal project. Source code is private for now.",
    "outcome": "Repeatable task setup, tested from day one."
  },
  {
    "slug": "isbogi",
    "title": "ISBOGI",
    "kind": "personal",
    "tagline": "Live van arrivals and seats, built as a research pilot.",
    "period": "Nov 2026",
    "problem": "I needed a working app to test whether commuters find live van arrivals and seat counts useful.",
    "overview": "A phone web app showing van arrivals, seats and service alerts, plus a facilitator panel for running test scenarios. All vehicle data is simulated. Runs on Node.js with no installed packages.",
    "role": "Sole developer",
    "stack": [
      "Node.js",
      "Vanilla JavaScript",
      "Leaflet"
    ],
    "integrations": [
      "OpenStreetMap",
      "OSRM routing",
      "Nominatim place search"
    ],
    "stats": [
      {
        "value": "4",
        "label": "routes: one from the research, three invented for testing",
        "source": "The project's README"
      },
      {
        "value": "6",
        "label": "test scenarios the facilitator can run live",
        "source": "The facilitator panel"
      },
      {
        "value": "0",
        "label": "packages to install before it runs",
        "source": "Node.js built-ins; the map library is bundled"
      }
    ],
    "phases": [
      {
        "title": "The commuter app",
        "period": "2 Nov 2026",
        "summary": "Arrivals, seats and a map that copes with weak signal.",
        "milestones": [
          {
            "id": "is-sim",
            "title": "Simulated fleet and API",
            "date": "2026-11-02",
            "ref": "README and source, 2 Nov",
            "refKind": "build",
            "change": "A server that simulates vans, arrival times and seats on four routes.",
            "significance": "A realistic test with no real vehicle data.",
            "verification": "code"
          },
          {
            "id": "is-board",
            "title": "Stop-centred departures board",
            "date": "2026-11-02",
            "ref": "README and source, 2 Nov",
            "refKind": "build",
            "change": "Next vans with countdown, status and a seat map.",
            "significance": "Answers the commuter's question: when, and is there a seat?",
            "verification": "code"
          },
          {
            "id": "is-map",
            "title": "Live map with an offline fallback",
            "date": "2026-11-02",
            "ref": "README and source, 2 Nov",
            "refKind": "build",
            "change": "Vans on every route on an OpenStreetMap map, with a simple sketch if tiles fail.",
            "significance": "The map still helps when the connection is poor.",
            "verification": "code"
          },
          {
            "id": "is-weak",
            "title": "Built for weak signal",
            "date": "2026-11-02",
            "ref": "README and source, 2 Nov",
            "refKind": "build",
            "change": "Keeps the last update and warns when data is stale.",
            "significance": "The app stays honest when the connection drops.",
            "verification": "code"
          },
          {
            "id": "is-i18n",
            "title": "English and Bisaya",
            "date": "2026-11-02",
            "ref": "README and source, 2 Nov",
            "refKind": "build",
            "change": "A language switch with a first-draft Bisaya translation.",
            "significance": "Respondents can use the language they prefer.",
            "verification": "code"
          }
        ]
      },
      {
        "title": "The facilitator panel",
        "period": "2 Nov 2026",
        "summary": "Run test scenarios and edit routes without code.",
        "milestones": [
          {
            "id": "is-admin",
            "title": "Facilitator panel with test scenarios",
            "date": "2026-11-02",
            "ref": "README and source, 2 Nov",
            "refKind": "build",
            "change": "PIN-protected panel to trigger delays, breakdowns and signal loss.",
            "significance": "Every respondent sees the same scenario.",
            "verification": "code"
          },
          {
            "id": "is-editor",
            "title": "Route editor with safe saves",
            "date": "2026-11-02",
            "ref": "README and source, 2 Nov",
            "refKind": "build",
            "change": "Edit routes and stops on a map; each save keeps a backup.",
            "significance": "A bad edit can always be undone.",
            "verification": "code"
          }
        ]
      }
    ],
    "sourceNote": "Personal research project. All vehicle data is simulated and three of the four routes are invented test routes. Source code is private for now.",
    "outcome": "A working pilot with a facilitator panel for repeatable user testing."
  },
  {
    "slug": "systems-health-monitor",
    "title": "Systems Health Monitor",
    "kind": "professional",
    "tagline": "One screen for the health of every in-house system.",
    "period": "Dec 2026 to now",
    "problem": "Five in-house systems each kept their own logs and status, so spotting trouble meant checking each one separately.",
    "overview": "Checks every system each minute: uptime, response time, server load, job queues, certificates and security logs. A short \"needs attention\" list puts the worst problems first, and a \"Report an issue\" button inside each system sends reports here with the page and recent errors attached.",
    "role": "Developer",
    "stack": [
      "Laravel",
      "Vue 3",
      "Pinia",
      "Vue Router"
    ],
    "integrations": [
      "Entra ID sign-in",
      "Laravel Pulse",
      "Read-only database access to each system",
      "Embeddable report widget"
    ],
    "stats": [
      {
        "value": "5",
        "label": "systems watched from one screen",
        "source": "The app's system registry"
      },
      {
        "value": "1 minute",
        "label": "between checks of every system and its logs",
        "source": "The app's schedule"
      },
      {
        "value": "2",
        "label": "failed checks in a row before a system counts as down, so a blip raises no alarm",
        "source": "The health check rules"
      }
    ],
    "phases": [
      {
        "title": "One place for every system",
        "period": "9 Dec 2026",
        "summary": "Health checks, one log timeline and an issue reporter.",
        "milestones": [
          {
            "id": "hm-registry",
            "title": "Systems registered from one file",
            "date": "2026-12-09",
            "ref": "8fdb345",
            "refKind": "commit",
            "change": "Each system's name, address and log source set in one configuration file.",
            "significance": "Watching another system is configuration, not new code.",
            "verification": "commit"
          },
          {
            "id": "hm-log-sync",
            "title": "Every audit log in one timeline",
            "date": "2026-12-09",
            "ref": "9b6f0d5",
            "refKind": "commit",
            "change": "Reads each system's audit log through a read-only user, one queued job per system.",
            "significance": "Each table keeps its own bookmark, so retries never duplicate rows and one broken source never blocks the rest.",
            "verification": "commit"
          },
          {
            "id": "hm-health",
            "title": "Health checks with honest statuses",
            "date": "2026-12-09",
            "ref": "1b0f1e0",
            "refKind": "commit",
            "change": "Probes each system and its log sync; one failure means Degraded, two in a row mean Down.",
            "significance": "A single blip doesn't raise a false alarm.",
            "verification": "commit"
          },
          {
            "id": "hm-widget",
            "title": "\"Report an issue\" inside every system",
            "date": "2026-12-09",
            "ref": "1d2943d",
            "refKind": "commit",
            "change": "A floating button that sends the page, browser details, recent errors and screenshots.",
            "significance": "Reporters never sign in again, and a shared-secret signature stops them posing as someone else.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "A shared audit standard",
        "period": "14 Dec 2026",
        "summary": "One audit package that every system now runs.",
        "milestones": [
          {
            "id": "hm-audit-chain",
            "title": "Tamper-evident audit records",
            "date": "2026-12-14",
            "ref": "8dfabab",
            "refKind": "commit",
            "change": "Each audit row is chained to the one before it with a keyed hash, and checked daily.",
            "significance": "An altered, removed or inserted row raises a critical alert.",
            "verification": "commit"
          },
          {
            "id": "hm-audit-record",
            "title": "The same events recorded everywhere",
            "date": "2026-12-14",
            "ref": "4c69b53",
            "refKind": "commit",
            "change": "Sign-ins, denied access, downloads and data changes recorded the same way in all five systems.",
            "significance": "If an action can't be recorded, it doesn't happen.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "Deeper signals and access",
        "period": "14 Dec 2026",
        "summary": "Where time goes, what needs attention, and who sees what.",
        "milestones": [
          {
            "id": "hm-timing",
            "title": "Where a slow request spends its time",
            "date": "2026-12-14",
            "ref": "1c5cdf9",
            "refKind": "commit",
            "change": "Each probe is split into DNS lookup, connection, TLS and first-byte time.",
            "significance": "A slow system points to its cause, not just a number.",
            "verification": "commit"
          },
          {
            "id": "hm-runtime",
            "title": "Certificates, queues and server load",
            "date": "2026-12-14",
            "ref": "234a475",
            "refKind": "commit",
            "change": "After each probe it stores certificate dates, waiting and failed jobs, and each server's CPU, memory and disk.",
            "significance": "A stopped background worker shows up here first, and the overview never waits on five databases.",
            "verification": "commit"
          },
          {
            "id": "hm-attention",
            "title": "A \"needs attention\" list, worst first",
            "date": "2026-12-14",
            "ref": "a477f73",
            "refKind": "commit",
            "change": "Turns all of the signals into one short list across every system.",
            "significance": "Limits are settings, and they never change a system's up or down status.",
            "verification": "commit"
          },
          {
            "id": "hm-access",
            "title": "Each person sees only their systems",
            "date": "2026-12-14",
            "ref": "6eaa481",
            "refKind": "commit",
            "change": "Access groups decide which systems, tickets and logs each person can see.",
            "significance": "Security logs are shared on a need-to-know basis.",
            "verification": "commit"
          },
          {
            "id": "hm-dark",
            "title": "Dark mode",
            "date": "2026-12-14",
            "ref": "b72414e",
            "refKind": "commit",
            "change": "A dark theme alongside the light one, with a refreshed app shell.",
            "significance": "Easier on the eyes on a screen left open all day.",
            "verification": "commit"
          }
        ]
      }
    ],
    "sourceNote": "Private company codebase. No code or screenshots are shown; descriptions are written from commit history, and the illustrations use invented data.",
    "outcome": "Five systems watched from one screen, each checked every minute."
  },
  {
    "slug": "field-operations-platform",
    "title": "Field Operations & Support Platform",
    "kind": "professional",
    "tagline": "Runs support tickets, deployments and technician bookings.",
    "period": "Oct 2025 to now",
    "problem": "Support and field work was scattered across spreadsheets and separate tools.",
    "overview": "One platform for tasks, technician bookings, KPIs and documents, connected to Microsoft 365, Google Maps and NetSuite.",
    "role": "Developer",
    "stack": [
      "Laravel",
      "Livewire",
      "Alpine.js"
    ],
    "integrations": [
      "Microsoft OneDrive and SharePoint",
      "Google Maps Distance Matrix",
      "Microsoft Entra ID",
      "NetSuite",
      "Model Context Protocol (MCP)"
    ],
    "stats": [
      {
        "value": "4",
        "label": "major integrations: Microsoft 365, Entra ID, Google Maps and NetSuite",
        "source": "Project history"
      },
      {
        "value": "1",
        "label": "PDF render per sign-off, stored for every later view",
        "source": "The sign-off module"
      }
    ],
    "phases": [
      {
        "title": "Integrations that save time and money",
        "period": "Dec 2025 – Jan 2026",
        "summary": "Integrations that save time and money.",
        "milestones": [
          {
            "id": "fo-onedrive",
            "title": "Background uploads to OneDrive",
            "date": "2025-12-04",
            "ref": "9c1d026f",
            "refKind": "commit",
            "change": "File uploads to OneDrive run as background jobs.",
            "significance": "No waiting on slow uploads; failures retry.",
            "verification": "commit"
          },
          {
            "id": "fo-maps",
            "title": "Cheaper travel-time lookups",
            "date": "2026-01-23",
            "ref": "a4b4bfc6",
            "refKind": "commit",
            "change": "Cached Google Maps travel-time lookups.",
            "significance": "Fewer billed API calls.",
            "verification": "commit"
          },
          {
            "id": "fo-kpi",
            "title": "KPI scoring rework",
            "date": "2026-01-07",
            "ref": "a0c133d2",
            "refKind": "commit",
            "change": "Reworked how support KPIs are synced and scored.",
            "significance": "Service reports stay consistent.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "Field tracking and finance reconciliation",
        "period": "Apr – May 2026",
        "summary": "An API for the field app; finance reconciliation.",
        "milestones": [
          {
            "id": "fo-tracking-api",
            "title": "Technician tracking API",
            "date": "2026-04-28",
            "ref": "d85dd56c",
            "refKind": "commit",
            "change": "A dedicated API for technician job tracking.",
            "significance": "The mobile app reports progress cleanly.",
            "verification": "commit"
          },
          {
            "id": "fo-reconcile",
            "title": "Project reconciliation with NetSuite",
            "date": "2026-05-18",
            "ref": "7360d17b",
            "refKind": "commit",
            "change": "Matches projects to their NetSuite records.",
            "significance": "Operations and finance see the same project.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "AI access and digital sign-off",
        "period": "Jul – Aug 2026",
        "summary": "AI access and digital sign-off.",
        "milestones": [
          {
            "id": "fo-mcp",
            "title": "MCP connector secured with Entra ID",
            "date": "2026-07-14",
            "ref": "94ffcfb0",
            "refKind": "commit",
            "change": "An AI assistant connector secured with Microsoft Entra ID.",
            "significance": "AI tools only see data as an authenticated user.",
            "verification": "commit"
          },
          {
            "id": "fo-signoff",
            "title": "Sign-off templates and PDFs",
            "date": "2026-08-18",
            "ref": "17ff82b4",
            "refKind": "commit",
            "change": "Sign-off templates, stored signatures and one-time PDF rendering.",
            "significance": "Documents aren't regenerated on every view.",
            "verification": "commit"
          }
        ]
      }
    ],
    "sourceNote": "Private company codebase. No code or screenshots are shown; descriptions are written from commit history.",
    "outcome": "Now used across company operations, making routine work run more smoothly."
  },
  {
    "slug": "field-technician-app",
    "title": "Field Technician Mobile App",
    "kind": "professional",
    "tagline": "The app technicians use on site, even with no signal.",
    "period": "Oct 2025 to now",
    "problem": "Technicians often work where there's poor or no signal.",
    "overview": "Scan a job, record progress, upload photos and collect sign-off offline. Everything syncs when the phone reconnects.",
    "role": "Developer",
    "stack": [
      "Flutter",
      "Dart",
      "Drift"
    ],
    "integrations": [
      "Firebase Cloud Messaging",
      "Google Maps",
      "REST APIs"
    ],
    "stats": [
      {
        "value": "0",
        "label": "signal needed to scan a job, add photos or collect a sign-off",
        "source": "The app's offline mode"
      },
      {
        "value": "1",
        "label": "first-in, first-out queue keeps every sync in order",
        "source": "The sync queue"
      },
      {
        "value": "0",
        "label": "development settings allowed in a release build",
        "source": "The release build guard"
      }
    ],
    "phases": [
      {
        "title": "Working offline",
        "period": "Oct – Nov 2025",
        "summary": "Offline-first from the start.",
        "milestones": [
          {
            "id": "fa-offline",
            "title": "Offline detection",
            "date": "2025-10-23",
            "ref": "d33d94d",
            "refKind": "commit",
            "change": "Detects lost signal and pauses network actions.",
            "significance": "No half-finished jobs.",
            "verification": "commit"
          },
          {
            "id": "fa-sync",
            "title": "Screen-aware background sync",
            "date": "2025-10-27",
            "ref": "4ac6143",
            "refKind": "commit",
            "change": "Background sync that adapts to the current screen.",
            "significance": "Fresh data without overwriting edits.",
            "verification": "commit"
          },
          {
            "id": "fa-push",
            "title": "Push notifications",
            "date": "2025-10-31",
            "ref": "9c5bc05",
            "refKind": "commit",
            "change": "Push notifications for new jobs.",
            "significance": "Technicians hear about work instantly.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "Digital sign-off on device",
        "period": "Feb – Aug 2026",
        "summary": "Sign-off collected on the device.",
        "milestones": [
          {
            "id": "fa-signoff",
            "title": "Sign-off templates stored on the device",
            "date": "2026-08-17",
            "ref": "d9b7191",
            "refKind": "commit",
            "change": "Sign-off templates stored on the phone.",
            "significance": "Sign-off works with no signal.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "Making sync reliable",
        "period": "Jul – Oct 2026",
        "summary": "Making sync reliable.",
        "milestones": [
          {
            "id": "fa-audit",
            "title": "Found a critical sync bug",
            "date": "2026-07-24",
            "ref": "0284d11",
            "refKind": "commit",
            "change": "An audit found the app and server data formats had drifted.",
            "significance": "Caught a silent data-loss risk.",
            "verification": "commit"
          },
          {
            "id": "fa-queue",
            "title": "Queued sync instead of polling",
            "date": "2026-08-26",
            "ref": "5e6ad0c",
            "refKind": "commit",
            "change": "Replaced a polling lock with a first-in, first-out queue.",
            "significance": "Sync runs in order, without busy-waiting.",
            "verification": "commit"
          },
          {
            "id": "fa-breaker",
            "title": "Circuit breaker for the server",
            "date": "2026-10-08",
            "ref": "4f525a2",
            "refKind": "commit",
            "change": "A circuit breaker pauses sync when the server keeps failing.",
            "significance": "Protects the server and the phone's battery.",
            "verification": "commit"
          },
          {
            "id": "fa-release-guard",
            "title": "Release build guard",
            "date": "2026-08-26",
            "ref": "5a4352b",
            "refKind": "commit",
            "change": "Release builds refuse development settings.",
            "significance": "Misconfigured releases never ship.",
            "verification": "commit"
          }
        ]
      }
    ],
    "sourceNote": "Private company codebase. No code or screenshots are shown; descriptions are written from commit history.",
    "outcome": "Found a data-format bug and rebuilt sync to be reliable."
  },
  {
    "slug": "client-service-portal",
    "title": "Client Service Portal",
    "kind": "professional",
    "tagline": "Lets clients track tickets and download sign-offs.",
    "period": "Aug 2026 to now",
    "problem": "Clients had to email to find out where their tickets stood.",
    "overview": "Ticket tracking, sign-off PDFs, two-factor sign-in and a feedback form, linked to the operations platform.",
    "role": "Developer",
    "stack": [
      "Laravel",
      "Filament"
    ],
    "integrations": [
      "Microsoft Graph",
      "REST APIs",
      "Real-time updates"
    ],
    "stats": [
      {
        "value": "2-factor",
        "label": "sign-in, on accounts approved by an administrator",
        "source": "User administration"
      },
      {
        "value": "0",
        "label": "separate email services: mail goes through the company's Microsoft 365",
        "source": "The Microsoft Graph integration"
      }
    ],
    "phases": [
      {
        "title": "Accounts and tickets",
        "period": "Aug 2026",
        "summary": "Accounts, tickets and sign-offs.",
        "milestones": [
          {
            "id": "cp-mfa",
            "title": "User administration with two-factor sign-in",
            "date": "2026-08-13",
            "ref": "5d09609",
            "refKind": "commit",
            "change": "User approval and two-factor sign-in management.",
            "significance": "Client data stays behind controlled accounts.",
            "verification": "commit"
          },
          {
            "id": "cp-tickets",
            "title": "Ticket tracking",
            "date": "2026-08-24",
            "ref": "e041748",
            "refKind": "commit",
            "change": "Ticket tracking with notifications.",
            "significance": "Clients check progress themselves.",
            "verification": "commit"
          },
          {
            "id": "cp-signoff",
            "title": "Completed sign-offs for clients",
            "date": "2026-08-18",
            "ref": "112cca3",
            "refKind": "commit",
            "change": "Completed sign-offs, linked to each site.",
            "significance": "Closes the loop from the technician app.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "Connecting the systems",
        "period": "Sep 2026",
        "summary": "Connecting the systems.",
        "milestones": [
          {
            "id": "cp-connection",
            "title": "Health-checked platform connection",
            "date": "2026-09-03",
            "ref": "f92d5c6",
            "refKind": "commit",
            "change": "A health-checked link to the operations platform.",
            "significance": "Problems show as a clear status, not silent failures.",
            "verification": "commit"
          },
          {
            "id": "cp-feedback",
            "title": "Feedback forwarded to the operations team",
            "date": "2026-09-21",
            "ref": "bb2204e",
            "refKind": "commit",
            "change": "Client feedback becomes work items for the ops team.",
            "significance": "Feedback lands where the team already works.",
            "verification": "commit"
          },
          {
            "id": "cp-graph",
            "title": "Email through Microsoft Graph",
            "date": "2026-09-21",
            "ref": "8bcac8c",
            "refKind": "commit",
            "change": "Email sent through Microsoft Graph.",
            "significance": "Uses the company's Microsoft 365, not a separate service.",
            "verification": "commit"
          }
        ]
      }
    ],
    "sourceNote": "Private company codebase. No code or screenshots are shown; descriptions are written from commit history.",
    "outcome": "Clients check their own tickets and download completed sign-offs, behind two-factor sign-in."
  },
  {
    "slug": "floor-planning-board",
    "title": "Production Floor Planning Board",
    "kind": "professional",
    "tagline": "A shared floor planner with live edit locks.",
    "period": "Jul 2026 to now",
    "problem": "Several teams plan the same floor and could overwrite each other.",
    "overview": "Bays and zones on one board, with Microsoft sign-in, field-level permissions, and locks while someone edits.",
    "role": "Developer",
    "stack": [
      "Laravel",
      "Vue"
    ],
    "integrations": [
      "Entra ID SSO",
      "IIS hosting"
    ],
    "stats": [
      {
        "value": "Every request",
        "label": "checked against Microsoft Entra ID sign-in",
        "source": "The sign-in middleware"
      },
      {
        "value": "Every save",
        "label": "checked field by field for permission",
        "source": "The field-level permissions"
      },
      {
        "value": "Every change",
        "label": "logged to the real user, even during impersonation",
        "source": "The audit log"
      }
    ],
    "phases": [
      {
        "title": "Secure foundations",
        "period": "27–30 Jul 2026",
        "summary": "Secure foundations in week one.",
        "milestones": [
          {
            "id": "fb-sso",
            "title": "Entra ID sign-in",
            "date": "2026-07-27",
            "ref": "dc3804f",
            "refKind": "commit",
            "change": "Microsoft Entra ID sign-in, checked on every request.",
            "significance": "No extra passwords; access follows company groups.",
            "verification": "commit"
          },
          {
            "id": "fb-fields",
            "title": "Field-level permissions",
            "date": "2026-07-28",
            "ref": "5b2d176",
            "refKind": "commit",
            "change": "Permissions checked field by field on every save.",
            "significance": "Teams share a board but change only what they own.",
            "verification": "commit"
          },
          {
            "id": "fb-audit",
            "title": "Audit log that understands impersonation",
            "date": "2026-07-30",
            "ref": "19c0bbd",
            "refKind": "commit",
            "change": "Audit log records the real user, even during impersonation.",
            "significance": "Support access stays accountable.",
            "verification": "commit"
          }
        ]
      },
      {
        "title": "Working together live",
        "period": "Aug – Sep 2026",
        "summary": "Working together live.",
        "milestones": [
          {
            "id": "fb-presence",
            "title": "Live editing presence",
            "date": "2026-08-06",
            "ref": "b1be127",
            "refKind": "commit",
            "change": "Shows who is editing a locked bay.",
            "significance": "People see conflicts before they happen.",
            "verification": "commit"
          },
          {
            "id": "fb-locks",
            "title": "Lock contention fix",
            "date": "2026-09-08",
            "ref": "cdc034a",
            "refKind": "commit",
            "change": "Fixed a lock clean-up bug that blocked other zones.",
            "significance": "A concurrency bug that only appears at scale.",
            "verification": "commit"
          }
        ]
      }
    ],
    "sourceNote": "Private company codebase. No code or screenshots are shown; descriptions are written from commit history.",
    "outcome": "Teams share one board but change only what they own, and every change is logged to a real person."
  },
  {
    "slug": "procurement-workflow",
    "title": "Procurement Pricing Workflow",
    "kind": "professional",
    "tagline": "Pricing requests, vendor quotes and approvals in one place.",
    "period": "May – Sep 2026",
    "problem": "Pricing requests had no consistent way to compare vendors or track status.",
    "overview": "Raise a request, compare vendor quotes and track every line item's status.",
    "role": "Developer",
    "stack": [
      "Laravel",
      "Livewire"
    ],
    "integrations": [
      "GitHub Actions"
    ],
    "stats": [
      {
        "value": "1",
        "label": "source for every role and permission",
        "source": "The access control setup"
      },
      {
        "value": "1",
        "label": "audit trail across the app, tracing each change to a person",
        "source": "The audit trail"
      },
      {
        "value": "0",
        "label": "database servers needed to run the tests in CI",
        "source": "The test setup, on SQLite"
      }
    ],
    "phases": [
      {
        "title": "Remediation and hardening",
        "period": "16 Sep 2026",
        "summary": "One focused hardening pass.",
        "milestones": [
          {
            "id": "pw-access",
            "title": "Permission-based access control",
            "date": "2026-09-16",
            "ref": "af2bdbd",
            "refKind": "commit",
            "change": "Roles and permissions from one repeatable source.",
            "significance": "Access rules are defined once.",
            "verification": "commit"
          },
          {
            "id": "pw-audit",
            "title": "General audit trail",
            "date": "2026-09-16",
            "ref": "3452b1a",
            "refKind": "commit",
            "change": "One audit trail across the whole app.",
            "significance": "Every change traces to a person.",
            "verification": "commit"
          },
          {
            "id": "pw-uploads",
            "title": "Safer file uploads",
            "date": "2026-09-16",
            "ref": "24d1c3f",
            "refKind": "commit",
            "change": "Random file names and permission checks on uploads.",
            "significance": "Files can't be guessed or opened by the wrong user.",
            "verification": "commit"
          },
          {
            "id": "pw-tests",
            "title": "Fast automated tests",
            "date": "2026-09-16",
            "ref": "4684a80",
            "refKind": "commit",
            "change": "Fast automated tests on SQLite.",
            "significance": "Tests run quickly in CI without a database server.",
            "verification": "commit"
          }
        ]
      }
    ],
    "sourceNote": "Private company codebase. No code or screenshots are shown; descriptions are written from commit history.",
    "outcome": "Permission-based access, a full audit trail, safer uploads and automated tests in CI."
  }
];

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function allMilestones() {
  return projects.flatMap((project) =>
    project.phases.flatMap((phase) => phase.milestones.map((milestone) => ({ project, milestone }))),
  );
}

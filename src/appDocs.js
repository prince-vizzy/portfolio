// Case studies for the app projects, shown by AppModal.
//
// Structure of every entry (modelled on developer case-study guides):
//   facts     summary header: role, type, timeline, status
//   sections  The problem / Approach / What it does / Key decisions / Outcome and what is next
// cardFit / cardBg: how the card image sits in the shared 100% x 300px box (cover by default;
// logos use contain on their own background colour).
// repo: public GitHub URL, shown as a link (left out for private repos).
// A bullet is either a string or { t: 'bold lead', d: 'explanation' }.

export const APP_DOCS = {
  'border-wallet': {
    id: 'border-wallet',
    title: 'Border Wallet',
    tag: 'Android · Flutter',
    cardImage: '/border-wallet-logo.png',
    cardFit: 'contain',
    cardBg: '#122c1c',
    cardAlt: 'Border Wallet app icon',
    cardSummary:
      'An Android app for money agents at the Kenya–Tanzania border: customer balances, payouts in the other currency at the rate used, and numbered receipts, working offline.',
    chips: ['Flutter / Dart', 'Supabase / PostgreSQL', 'Offline-first'],
    facts: [
      ['Role', 'Sole developer: design, database, app and tests'],
      ['Type', 'Android app with a Supabase backend'],
      ['Timeline', 'Nov – Dec 2026'],
      ['Status', 'Version 1.0.0 built, with 121 automated tests passing at release'],
    ],
    stack: ['Flutter 3.38', 'Dart 3.10', 'Riverpod', 'go_router', 'Supabase', 'PostgreSQL', 'pgTAP'],
    sections: [
      {
        heading: 'The problem',
        body:
          'A money agent at the Kenya–Tanzania border takes money from a customer in one currency (KES or TZS) and pays it out later in the other, sometimes in several payouts at different rates. The agent has to know what is left for each customer, what rate each payout used, and be able to give a receipt that nobody can quietly change afterwards.',
      },
      {
        heading: 'Approach',
        body:
          'The phone app talks straight to Supabase, with no server of my own to run. Reads go through row-level security, and every write goes through a database function that checks the money rules. Flutter gave one Android codebase with good offline support. I kept the rules in the database so the app cannot disagree with the ledger.',
      },
      {
        heading: 'What it does',
        bullets: [
          { t: 'Customers', d: 'profile with name (picked from phone contacts), Kenyan or Tanzanian number saved with its country code, optional ID and a first deposit. Search works on a name or a phone written any way.' },
          { t: 'Payouts', d: 'send in the other currency at a rate that starts at the last one used, with today’s market rate underneath. The server refuses anything over the balance.' },
          { t: 'Receipts', d: 'numbered MP-0001, MP-0002 and so on, sent as a PDF in WhatsApp or as an SMS. Wrong ones are voided with a reason, never deleted.' },
          { t: 'Extras', d: 'Excel export per customer, History for settled customers, Trash with restore, and a 20-step walkthrough on the real screens.' },
          { t: 'Security', d: '4-digit PIN with optional fingerprint, lock after 2 minutes away, limits on wrong PINs.' },
        ],
      },
      {
        heading: 'Key decisions',
        bullets: [
          { t: 'Money as integers, rates as exact decimals.', d: 'KES is stored in cents and TZS in whole shillings; rates are numeric(12,4). Floating-point numbers are never used for money, so rounding errors cannot creep into balances.' },
          { t: 'The server computes every deduction.', d: 'Exact integer arithmetic, rounded half-up. The phone only shows a preview, so the app and the database cannot drift apart.' },
          { t: 'Append-only receipts.', d: 'Triggers allow only a one-time void. Each receipt stores the balance after it, so a later void never changes a receipt that was already shared.' },
          { t: 'Reserved receipt numbers for offline use.', d: 'Numbers are reserved ahead of time, so a receipt made without internet gets its real number at once and can be sent by SMS straight away. The trade-off is that unused numbers can leave gaps.' },
          { t: 'A client reference on every write.', d: 'If the connection drops mid-request, a retry can never record a deposit or payout twice.' },
          { t: 'One account per backend.', d: 'It keeps the security model simple for a single agent, while every row still carries an owner so the app could support more agents later.' },
        ],
      },
      {
        heading: 'Outcome and what is next',
        bullets: [
          'Version 1.0.0 is built as a signed release, with a written documentation PDF covering features, database, security and privacy.',
          'Tested with Dart tests and pgTAP SQL tests against a local Supabase stack.',
          { t: 'Known limits:', d: 'one account only; the offline copy is private to the app but not separately encrypted; receipt numbers can have gaps; free Supabase projects pause after a week without use.' },
          { t: 'Next:', d: 'support several agents by changing the sign-up rule, and set up paid backups once real customer money is recorded.' },
        ],
      },
    ],
  },

  enduata: {
    id: 'enduata',
    title: 'Enduata Maize Logistics',
    tag: 'Android · Flutter',
    cardImage: '/enduata-logo.png',
    cardFit: 'contain',
    cardBg: '#fefefe',
    cardAlt: 'Enduata app logo',
    cardSummary:
      'A trip-recording app for a maize haulage business: every purchase, route tax, fuel stop and sale on a trip, with profit per trip, per truck and per month.',
    chips: ['Flutter / Dart', 'Supabase / PostgreSQL', 'CI with GitHub Actions'],
    facts: [
      ['Role', 'Sole developer: data model, database, app, tests and CI'],
      ['Type', 'Client project: Android app with a Supabase backend'],
      ['Timeline', 'Oct 2026 onward'],
      ['Status', 'In development against a phased roadmap'],
    ],
    stack: ['Flutter 3.38', 'Dart 3.10', 'Supabase', 'PostgreSQL', 'pgTAP', 'GitHub Actions'],
    sections: [
      {
        heading: 'The problem',
        body:
          'A company buys maize in Tanzania or Zambia, hauls it with its own trucks and sells it in Nairobi in 90 kg bags. Costs arrive in several currencies along the route: purchase, local taxes, border fees, fuel, crew and truck running costs. On paper and spreadsheets the owners could not easily answer: is this trip making money, which truck earns more, and where does the money go?',
      },
      {
        heading: 'Approach',
        body:
          'Record every trip completely, in the original currency of each cost, and calculate profit in the database. PostgreSQL views are the single source of truth for every figure; a small Dart package mirrors the formulas for use on the phone. Flutter and Supabase kept it to one developer and one codebase for a one-owner, one-phone business.',
      },
      {
        heading: 'What it does',
        bullets: [
          'Records a purchase from a supplier, every cost on the route (each in its own currency with the rate used), fuel stops with odometer readings, and sales to buyers with the amount paid and the balance.',
          'Follows a trip through draft → on the road → offloaded → closed.',
          'Reports profit per trip, per truck and per month from database views.',
          'Email sign-in with a 6-digit code, and an app lock with PIN and fingerprint.',
        ],
      },
      {
        heading: 'Key decisions',
        bullets: [
          { t: 'Formulas tested twice against the same fixtures.', d: 'Each fixture is a trip with its expected results. Generated SQL tests check the database; a Dart test checks the Dart copy. If either changes a result, CI fails, so the two implementations cannot drift apart.' },
          { t: 'Taxes and checkpoints are data, not code.', d: 'They are cost-type rows, optionally tied to a route, because Tanzania and Zambia routes pass different checkpoints. A new tax is a new row, not a new release.' },
          { t: 'Money stays in its original currency.', d: 'Amounts are integers in minor units with the currency code and the rate used, so a figure can always be traced back to what was actually paid.' },
          { t: 'Append-only records with an audit trail.', d: 'Money rows are voided with a reason and re-entered, never edited. A closed trip can only be corrected with a written reason, and every change keeps the old value, the new value and the reason.' },
          { t: 'The app can only read; writes go through functions.', d: 'Row-level security limits reads to the owner, and every write is a database function that checks ownership and the business rules.' },
          { t: 'One account per project.', d: 'Decided with the client to match how the business works. Every table still has an owner column, so splitting into several accounts later is a small change.' },
        ],
      },
      {
        heading: 'Outcome and what is next',
        bullets: [
          'Database, calculation package and app are built and tested together; GitHub Actions runs the fixture check, pgTAP database tests, the Dart package tests, and Flutter analyze and tests on every push.',
          { t: 'Next on the roadmap:', d: 'offline recording with an ordered sync queue, receipt photos, and Excel and PDF reports produced on the phone.' },
          'This is a client project, so no real business figures are shown here.',
        ],
      },
    ],
  },

  rental: {
    id: 'rental',
    title: 'Rental',
    tag: 'Web · React / Firebase',
    cardImage: '/rental-card.jpeg',
    cardAlt: 'Rental property listings app',
    cardSummary:
      'A property rental marketplace: browse listings on a map, search in plain language with Gemini, chat with agents, bookmark homes, and upload your own listings.',
    chips: ['React', 'Firebase', 'Gemini AI search'],
    facts: [
      ['Role', 'Sole developer'],
      ['Type', 'React web app on Firebase'],
      ['Timeline', 'Apr – May 2026'],
      ['Status', 'Working prototype'],
    ],
    stack: ['React 18', 'Firebase Auth', 'Firestore', 'Firebase Storage', 'Gemini API', 'Leaflet', 'Firebase Data Connect'],
    sections: [
      {
        heading: 'The problem',
        body:
          'Finding a rental home usually means filtering many listings by hand and then chasing the agent to ask questions. I wanted listings, a map, search, saved homes and a conversation with the agent in one place.',
      },
      {
        heading: 'Approach',
        body:
          'A React single-page app on Firebase, so authentication, data and image storage need no server of my own. Search is the interesting part: instead of a wall of filters, the user types what they want and the Gemini API ranks the listings against it.',
      },
      {
        heading: 'What it does',
        bullets: [
          'Listings with photos, price, bedrooms, bathrooms, amenities and category, in a horizontal grid and a detail page.',
          'Natural-language search ranked by Gemini, and a map view with Leaflet.',
          'Sign up and sign in with Firebase Authentication, profile pictures and bookmarks.',
          'Agent profiles, following agents, and real-time chat with a conversation list.',
          'An upload page for agents to add listings with images.',
        ],
      },
      {
        heading: 'Key decisions',
        bullets: [
          { t: 'AI search over filter forms.', d: 'Listings are serialised into short text records and sent to Gemini with the user’s query, which returns the best matches. It handles a query like “two bedrooms near Rongai under 20,000” without a form field for each part.' },
          { t: 'Firebase for auth, data and storage.', d: 'No backend to build or host, which fits a one-developer project.' },
          { t: 'A fuller data model than the screens use.', d: 'A Firebase Data Connect schema models users, items, rental requests, rentals, reviews and bookmarks, so a booking flow can be added without redesigning the data.' },
        ],
      },
      {
        heading: 'Outcome and what is next',
        bullets: [
          'A working prototype covering listing, search, chat and upload.',
          { t: 'Known limit:', d: 'the Gemini key is read in the browser (a React environment variable), so it is visible to users. The fix is to move the search call behind a server function.' },
          { t: 'Next:', d: 'that server-side search call, and the booking flow the schema already models.' },
        ],
      },
    ],
  },

  'alita-flow': {
    id: 'alita-flow',
    repo: 'https://github.com/prince-vizzy/alita-flow',
    title: 'Alita Flow',
    tag: 'PWA · React',
    cardImage: '/alita-flow.png',
    cardFit: 'contain',
    cardBg: '#ffffff',
    cardAlt: 'Alita Flow — Inventory & Sales PWA',
    cardSummary:
      'An installable offline-first inventory and point-of-sale app for a plumbing/hardware shop, syncing stock live to a Google Sheet.',
    chips: ['React / Vite', 'PWA / Offline-first', 'Google Apps Script'],
    facts: [
      ['Role', 'Sole developer'],
      ['Type', 'Installable progressive web app'],
      ['Timeline', 'Aug – Sep 2026'],
      ['Status', 'Live at alita-flow.vercel.app'],
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'vite-plugin-pwa', 'Google Apps Script', 'Google Sheets'],
    sections: [
      {
        heading: 'The problem',
        body:
          'A hardware shop and a food trolley needed one simple way to record sales and restocking from a phone, with the stock figures ending up in a Google Sheet, and without the app becoming useless whenever the connection drops.',
      },
      {
        heading: 'Approach',
        body:
          'A React and Vite progressive web app that installs on the phone and caches itself, with Google Sheets as the backend through an Apps Script web app. There is no database or server to run, and the sheet is readable by anyone who can open a spreadsheet.',
      },
      {
        heading: 'What it does',
        bullets: [
          { t: 'Shop', d: 'plumbing and hardware, one stock number per item.' },
          { t: 'Trolley', d: 'food cooked and sold daily, with a regular (raw) and a cooked (ready to sell) number per item.' },
          'Browse, sell and restock; stock syncs live to the sheet.',
          'Everything works offline: the app shell and product photos are precached, and offline actions queue and sync once back online.',
        ],
      },
      {
        heading: 'Key decisions',
        bullets: [
          { t: 'Offline queue with real timestamps.', d: 'A sale made offline is recorded with the time it actually happened, then synced in order later.' },
          { t: 'Failures are surfaced, not swallowed.', d: 'If a queued action can no longer succeed (stock ran out meanwhile), it leaves the queue and is shown as an error instead of silently disappearing.' },
          { t: 'Two businesses, one queue.', d: 'Shop and trolley have separate data and sheet tabs and share only the offline queue, which tags every action with its section so neither processes the other’s changes.' },
          { t: 'Cooked stock derived from today’s log.', d: 'Selling is blocked until something has been cooked. Because cooked stock is computed from the current day’s rows, it resets itself at midnight with no scheduled job, and leftovers appear in a 7-day waste panel.' },
        ],
      },
      {
        heading: 'Outcome and what is next',
        bullets: [
          'Deployed and installable; the stock sheet updates as items are sold or added.',
          { t: 'Trolley stock flow:', d: 'add stock adds to regular; cook moves regular to cooked; sold takes from cooked.' },
        ],
      },
    ],
  },

  mpesa: {
    id: 'mpesa',
    repo: 'https://github.com/prince-vizzy/mpesa-budget',
    title: 'M-Pesa Budget Tracker',
    tag: 'Android · Flutter',
    cardImage: '/finance.png',
    cardAlt: 'M-Pesa Budget Tracker',
    cardSummary:
      'A Flutter app that reads M-Pesa SMS notifications, categorises spending by merchant and shows budgets with live charts, stored locally in SQLite.',
    chips: ['Flutter / Dart', 'SQLite', 'SMS parsing'],
    facts: [
      ['Role', 'Sole developer'],
      ['Type', 'Flutter app, with a Node.js API and React dashboard in the same repository'],
      ['Timeline', 'Dec 2025 – Aug 2026'],
      ['Status', 'Working prototype'],
    ],
    stack: ['Flutter', 'Dart', 'SQLite', 'Node.js / Express', 'Socket.IO', 'React'],
    sections: [
      {
        heading: 'The problem',
        body:
          'M-Pesa sends an SMS for every transaction, but a list of messages says nothing about where the money goes. I wanted spending grouped by category and merchant, with a budget to compare against.',
      },
      {
        heading: 'Approach',
        body:
          'Read the SMS on the phone itself, parse the details, and keep everything in a local SQLite database. That means no bank API, no account linking and no server needed for the core app. A separate Node.js backend and React dashboard handle imports and bigger charts.',
      },
      {
        heading: 'What it does',
        bullets: [
          'Event-based listeners pick up M-Pesa SMS in real time and parse the transaction details.',
          'Categorises spending by merchant; anything unrecognised goes to an uncategorised queue for later.',
          'Budget tracking, category rollups, notifications and live charts.',
          'The Node.js API (Express, Socket.IO, SQLite) imports a phone database or JSON export, and the React dashboard shows charts and updates in real time.',
        ],
      },
      {
        heading: 'Key decisions',
        bullets: [
          { t: 'On-device parsing and storage.', d: 'Transaction data never has to leave the phone, and the app works fully offline.' },
          { t: 'An uncategorised queue.', d: 'Parsing is never perfect, so unknown merchants are held for review instead of being guessed into the wrong category.' },
          { t: 'Optional backend.', d: 'The phone app does not depend on the API; the API and dashboard are an add-on for analysis on a larger screen.' },
        ],
      },
      {
        heading: 'Outcome and what is next',
        bullets: [
          'A working prototype from SMS to categorised, budgeted spending.',
          { t: 'Next:', d: 'more merchant rules to cut the uncategorised queue, and a hardened import path between phone and dashboard.' },
        ],
      },
    ],
  },

  'shii-ngapi': {
    id: 'shii-ngapi',
    repo: 'https://github.com/prince-vizzy/shii-ngapi',
    title: 'Shii Ngapi',
    tag: 'Web · Python / Flask',
    cardImage: '/matatu-hero.png',
    cardAlt: 'Shii Ngapi — Nairobi Transit Planner',
    cardSummary:
      'A Nairobi matatu journey planner that finds the fastest route between any two points, with transfer stages, live fare estimates and route lines on a map.',
    chips: ['Python / Flask', 'Routing engine', 'Google Maps'],
    facts: [
      ['Role', 'Sole developer: data preparation, routing engine and front end'],
      ['Type', 'Web app on Flask'],
      ['Timeline', 'May – Aug 2026'],
      ['Status', 'Working prototype (45 commits)'],
    ],
    stack: ['Python', 'Flask', 'Google Maps', 'GeoJSON', 'Graph routing'],
    sections: [
      {
        heading: 'The problem',
        body:
          'Nairobi’s matatus run on hundreds of routes with no single place that tells you how to get from A to B, where to change, and what it should cost. I wanted to type two places and get the fastest way, with the transfers and a fare.',
      },
      {
        heading: 'Approach',
        body:
          'Build a routing graph from the Digital Matatus transit data (University of Nairobi and MIT Civic Data Design Lab, 2019: route shapes and stops), search it for the fastest multi-hop journey, and show the result on a live map. Fares are estimated and calibrated against a survey of what people actually pay.',
      },
      {
        heading: 'What it does',
        bullets: [
          'Finds the fastest route between any two points, including transfer stages.',
          'Shows an estimated fare for the journey.',
          'Draws the route and stops on a live map.',
        ],
      },
      {
        heading: 'Key decisions',
        bullets: [
          { t: 'Prepare the data ahead of time.', d: 'Build scripts produce the stop list, fares, road-following route shapes and a transfer cache offline, so a journey search does not have to compute them on every request.' },
          { t: 'Fares from real prices.', d: 'A fare survey (collected as a separate project) is used to calibrate the fare model instead of guessing a price per kilometre.' },
          { t: 'Validate with sample trips.', d: 'Routes were checked against known origin–destination pairs to make sure the planner returns sensible journeys.' },
        ],
      },
      {
        heading: 'Outcome and what is next',
        bullets: [
          'A working planner with transfers, fares and a map, backed by a reproducible data pipeline.',
          { t: 'Next:', d: 'more survey responses to tighten the fare estimates, and live matatu data if it becomes available.' },
        ],
      },
    ],
  },

  darts: {
    id: 'darts',
    repo: 'https://github.com/prince-vizzy/darts',
    title: 'Darts Scoring App',
    tag: 'Web · React',
    cardImage: '/darts.png',
    cardAlt: 'Darts Scoring and Dashboard App',
    cardSummary:
      'A live two-player darts scorer with 501/301 countdown logic, head-to-head history, win probability and checkout statistics.',
    chips: ['React', 'Local persistence', 'Live analytics'],
    facts: [
      ['Role', 'Sole developer'],
      ['Type', 'React web app, no backend'],
      ['Timeline', 'Apr 2026'],
      ['Status', 'Finished small project'],
    ],
    stack: ['React', 'JavaScript', 'localStorage'],
    sections: [
      {
        heading: 'The problem',
        body:
          'Keeping a darts score in your head or on paper means arithmetic mistakes, no record of past games and no sense of who is winning. I wanted a scorer that does the maths and remembers.',
      },
      {
        heading: 'Approach',
        body:
          'A small React app with no backend. Player and session state is saved in the browser, so a game survives a refresh and the app works with no server at all.',
      },
      {
        heading: 'What it does',
        bullets: [
          '501 and 301 countdown scoring, including busts and checkouts.',
          'Head-to-head history and saved player suggestions.',
          'Reactive win probability and set momentum during a game.',
          'Checkout statistics: success rates and common finish routes, to show what to practise.',
        ],
      },
      {
        heading: 'Key decisions',
        bullets: [
          { t: 'Zero backend.', d: 'Everything is stored locally, which makes it free to host and instant to use. The trade-off is that data lives on one device.' },
          { t: 'Derived statistics.', d: 'Win probability, momentum and checkout rates are calculated from the throw history rather than stored, so they always match the scoreboard.' },
        ],
      },
      {
        heading: 'Outcome and what is next',
        bullets: [
          'A finished scorer with the analytics a player or coach would want.',
          { t: 'Next:', d: 'optional sync so history follows a player across devices.' },
        ],
      },
    ],
  },
};

export const APP_ORDER = ['border-wallet', 'enduata', 'rental', 'alita-flow', 'mpesa', 'shii-ngapi', 'darts'];

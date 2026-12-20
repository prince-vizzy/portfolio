// Documentation for the app projects. Each entry feeds AppModal (tabs: Documentation,
// Screenshots, Live demo) and the project card on the home page.
//
// Screenshots: put images in public/screenshots/<id>/ and list them in `screenshots`
// as { src: '/screenshots/<id>/01-home.png', caption: '...' }. The tab is hidden while the
// list is empty. `demo` is 'iframe' | 'component' (rendered by App.jsx) or omitted.

export const APP_DOCS = {
  'border-wallet': {
    id: 'border-wallet',
    title: 'Border Wallet',
    tag: 'Android · Flutter',
    cardImage: '/border-wallet-logo.png',
    cardAlt: 'Border Wallet app icon',
    cardSummary:
      'An Android app for money agents at the Kenya–Tanzania border: customer balances, payouts in the other currency at the rate used, and numbered receipts, working offline.',
    chips: ['Flutter / Dart', 'Supabase / PostgreSQL', 'Offline-first'],
    summary:
      'A customer gives the agent money in one currency (KES or TZS) and is paid out later in the other, in one go or in several payouts. The app keeps each customer’s balance, works out what every payout takes off it at the rate used, and issues a numbered receipt for every deposit and payout.',
    stack: ['Flutter 3.38', 'Dart 3.10', 'Riverpod', 'go_router', 'Supabase', 'PostgreSQL', 'pgTAP'],
    sections: [
      {
        heading: 'What it does',
        bullets: [
          'Customers: profile with name (picked from phone contacts), Kenyan or Tanzanian phone number saved with its country code, optional ID and a first deposit. Search works on a name or a phone written any way.',
          'Payouts: send in the other currency at a rate that starts at the last one used, with today’s market rate shown underneath. The server refuses anything over the balance.',
          'Receipts: numbered MP-0001, MP-0002 and so on, sent to the customer as a PDF in WhatsApp or as an SMS. Wrong ones are voided with a reason, never deleted.',
          'Excel export of every receipt of a customer, History for fully paid-out customers, and a Trash with restore.',
          'Walkthrough: a 20-step guided tour on the real screens with example customers.',
        ],
      },
      {
        heading: 'Offline-first',
        body:
          'Everything keeps working without internet. Receipts made offline get their real numbers, which are reserved ahead of time, and sync in order once the phone is back online. Anything the server refuses is listed so it can be retried or discarded, never silently lost.',
      },
      {
        heading: 'Data safety',
        bullets: [
          'Row-level security: a user reads only their own rows.',
          'No direct writes: tables are read-only to the app. Every change goes through a database function that checks ownership and the money rules on the server.',
          'Receipts are append-only, enforced by triggers: they can be voided, never edited or deleted.',
          'Money is stored as integers in minor units and rates as exact decimals. Floating-point numbers are never used.',
          'Every write carries a client reference, so a retry never records anything twice.',
        ],
      },
      {
        heading: 'App security',
        body:
          'One account per backend, a 4-digit PIN with optional fingerprint, an automatic lock after 2 minutes away, and limits on wrong PIN attempts.',
      },
      {
        heading: 'Architecture',
        table: [
          ['App', 'Flutter, Riverpod for state, go_router for navigation'],
          ['Backend', 'Supabase: PostgreSQL, Auth, email codes through Gmail SMTP'],
          ['On the phone', 'flutter_secure_storage, local_auth, flutter_contacts, pdf / printing'],
          ['Native', 'Kotlin code to save to Downloads and send a PDF to a WhatsApp chat'],
          ['Tests', 'Dart tests and pgTAP SQL tests against a local Supabase stack'],
        ],
      },
    ],
    screenshots: [],
  },

  enduata: {
    id: 'enduata',
    title: 'Enduata Maize Logistics',
    tag: 'Android · Flutter',
    cardImage: '/enduata-logo.png',
    cardAlt: 'Enduata app logo',
    cardSummary:
      'A trip-recording app for a maize haulage business: every purchase, route tax, fuel stop and sale on a trip, with profit per trip, per truck and per month.',
    chips: ['Flutter / Dart', 'Supabase / PostgreSQL', 'CI with GitHub Actions'],
    summary:
      'The app replaces paper and spreadsheets for a company that buys maize in Tanzania or Zambia, hauls it with its own trucks and sells it in Nairobi in 90 kg bags. Every trip records what was bought, every tax and fee paid on the route in its own currency, what was offloaded and sold, and what the truck cost to run. The owners can answer at any time: is this trip making money, which truck earns more, and where does the money go?',
    stack: ['Flutter 3.38', 'Dart 3.10', 'Supabase', 'PostgreSQL', 'pgTAP', 'GitHub Actions'],
    sections: [
      {
        heading: 'Trip lifecycle',
        body:
          'A trip moves draft → on the road → offloaded → closed. A closed trip is shown read-only; to change it the owner writes a reason, and every change is kept (old value, new value, reason) in a change log. Money rows are never edited or deleted: they are voided with a reason and entered again.',
      },
      {
        heading: 'What a trip records',
        bullets: [
          'Purchase from a supplier: kilograms, price and currency.',
          'Every cost on the route: taxes, border fees, transport, crew allowances and truck running costs, each in its own currency with the exchange rate of the day.',
          'Fuel stops with litres, price, station and odometer reading.',
          'Sales to buyers in 90 kg bags, with the amount paid and the balance.',
        ],
      },
      {
        heading: 'Reports',
        body:
          'Profit per trip, per truck and per month, built on database views so every screen and export shows the same numbers.',
      },
      {
        heading: 'Correctness',
        bullets: [
          'The profit formulas are written once as JSON fixtures (a trip with its expected results). Generated SQL tests check the database against them, and a pure Dart copy of the formulas is tested against the same fixtures, so the two cannot drift apart.',
          'Single-owner security model: one account per project, owner-only row-level security on every table, and all writes through database functions.',
          'Append-only money rows with a full audit trail.',
          'CI on every push: fixture check, pgTAP database tests on a local Postgres, Dart package tests, and Flutter analyze and tests for the app.',
        ],
      },
      {
        heading: 'Architecture',
        table: [
          ['App', 'Flutter, Android only (one owner, one phone)'],
          ['Backend', 'Supabase: PostgreSQL, Auth with email code confirmation, row-level security'],
          ['Calculation', 'Shared formulas: SQL views plus a tested Dart package'],
          ['Sign-in', 'Email and password, 6-digit email code, app lock with PIN and fingerprint'],
          ['Delivery', 'GitHub Actions, signed release builds'],
        ],
      },
      {
        heading: 'A note on the data',
        body:
          'This is a client project. No real business figures are shown here; the demo uses made-up trips.',
      },
    ],
    screenshots: [],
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
    summary:
      'A React web app for finding and listing rental homes. Visitors browse listings with photos, details and a map, search in plain English, save favourites and message the agent; agents sign in to upload and manage listings.',
    stack: ['React 18', 'Firebase Auth', 'Firestore', 'Firebase Storage', 'Gemini API', 'Leaflet', 'Firebase Data Connect'],
    sections: [
      {
        heading: 'What it does',
        bullets: [
          'Property listings with photos, price, bedrooms, bathrooms, amenities and category, in a horizontal grid and a detail page.',
          'Natural-language search: the Gemini API ranks the listings against what the user types, for example by location, size or budget.',
          'Sign up and sign in with Firebase Authentication, with profile pictures and a customer ID.',
          'Bookmarks, and following agents.',
          'Real-time chat between a user and an agent, with a conversation list.',
          'Agent profiles and an upload page for adding new listings with images.',
          'Map view of listings with Leaflet.',
        ],
      },
      {
        heading: 'How it is built',
        table: [
          ['Front end', 'React 18, React Router, Tailwind-style utility CSS and CSS modules'],
          ['Auth and data', 'Firebase Authentication and Firestore; images in Firebase Storage'],
          ['AI search', 'Gemini API called from a small search utility that ranks serialised listings'],
          ['Schema', 'A Firebase Data Connect schema models users, items, rental requests, rentals, reviews and bookmarks'],
          ['Config', 'Keys come from environment variables; nothing secret is committed'],
        ],
      },
    ],
    screenshots: [],
  },

  darts: {
    id: 'darts',
    title: 'Darts Scoring App',
    tag: 'Web · React',
    cardImage: '/darts.png',
    cardAlt: 'Darts Scoring and Dashboard App',
    cardSummary:
      'A live two-player darts scorer with 501/301 countdown logic, head-to-head history, win probability and checkout statistics.',
    chips: ['React', 'Local persistence', 'Live analytics'],
    summary:
      'A two-player scorer for 501 and 301 games that keeps the scoreboard, remembers players and sessions in the browser, and turns the throws into simple coaching statistics. There is no backend: everything is stored on the device.',
    stack: ['React', 'JavaScript', 'localStorage'],
    sections: [
      {
        heading: 'What it does',
        bullets: [
          '501 / 301 countdown logic, including busts and checkouts.',
          'Head-to-head history and saved player suggestions.',
          'Reactive win probability and set momentum while a game is played.',
          'Checkout statistics: success rates and common finish routes, useful for choosing what to practise.',
        ],
      },
      {
        heading: 'How it is built',
        body:
          'Player and session state is persisted locally in the browser, so a game survives a refresh and the app works with no server at all.',
      },
    ],
    screenshots: [{ src: '/darts.png', caption: 'Scoreboard and dashboard' }],
    demo: 'iframe',
  },

  mpesa: {
    id: 'mpesa',
    title: 'M-Pesa Budget Tracker',
    tag: 'Android · Flutter',
    cardImage: '/finance.png',
    cardAlt: 'M-Pesa Budget Tracker',
    cardSummary:
      'A Flutter app that reads M-Pesa SMS notifications, categorises spending by merchant and shows budgets with live charts, stored locally in SQLite.',
    chips: ['Flutter / Dart', 'SQLite', 'SMS parsing'],
    summary:
      'The app listens for M-Pesa SMS notifications, parses the transaction details, categorises spending by merchant and presents budgeting charts. Data is kept locally in SQLite, so it works offline with no server.',
    stack: ['Flutter', 'Dart', 'SQLite', 'Node.js / Express (import API)', 'React (dashboard)'],
    sections: [
      {
        heading: 'What it does',
        bullets: [
          'Event-based listeners intercept M-Pesa SMS in real time and parse the transaction details.',
          'Auto-categorises transactions by merchant and shows top recurring categories.',
          'Budgets with live charts; all data persisted in a local SQLite database.',
        ],
      },
      {
        heading: 'Repository',
        body:
          'The repository also holds a Node.js backend (Express, Socket.IO, SQLite) for storage and import, and a React dashboard for charts and real-time updates.',
      },
    ],
    screenshots: [{ src: '/finance.png', caption: 'Budget overview' }],
    demo: 'component',
  },

  'shii-ngapi': {
    id: 'shii-ngapi',
    title: 'Shii Ngapi',
    tag: 'Web · Python / Flask',
    cardImage: '/matatu-hero.png',
    cardAlt: 'Shii Ngapi — Nairobi Transit Planner',
    cardSummary:
      'A Nairobi matatu journey planner that finds the fastest route between any two points, with transfer stages, live fare estimates and route lines on a map.',
    chips: ['Python / Flask', 'Routing engine', 'Google Maps'],
    summary:
      'A journey planner for Nairobi matatus. Pick two points and it finds the fastest route, including transfers, with a fare estimate and the route drawn on a live map.',
    stack: ['Python', 'Flask', 'Google Maps', 'GeoJSON', 'Graph routing'],
    sections: [
      {
        heading: 'What it does',
        bullets: [
          'Multi-hop routing between any two points, with transfer stages.',
          'Live fare estimates, calibrated from survey responses.',
          'Route polylines and stops on a live map.',
        ],
      },
      {
        heading: 'How it is built',
        body:
          'A routing engine in Python / Flask over a graph built from route shapes, stops and drive-time data, with Google Maps for geospatial visualisation. Route accuracy was validated with sample trips.',
      },
    ],
    screenshots: [
      { src: '/matatu-hero.png', caption: 'Journey planner' },
      { src: '/matatu.jpeg', caption: 'Matatu routes' },
    ],
    demo: 'iframe',
  },

  'alita-flow': {
    id: 'alita-flow',
    title: 'Alita Flow',
    tag: 'PWA · React',
    cardImage: '/alita-flow.png',
    cardAlt: 'Alita Flow — Inventory & Sales PWA',
    cardSummary:
      'An installable offline-first inventory and point-of-sale app for a plumbing/hardware shop, syncing stock live to a Google Sheet.',
    chips: ['React / Vite', 'PWA / Offline-first', 'Google Apps Script'],
    summary:
      'A React and Vite progressive web app for browsing inventory, selling items and adding stock. Stock is synced live to a Google Sheet, and selling or restocking while offline queues locally and syncs automatically once the device is back online.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'vite-plugin-pwa', 'Google Apps Script', 'Google Sheets'],
    sections: [
      {
        heading: 'Two businesses, one app',
        bullets: [
          'Shop: plumbing and hardware, one stock number per item.',
          'Trolley: food cooked and sold daily, with a regular (raw) and a cooked (ready to sell) stock number per item.',
          'Each section has its own data and sheet tabs; they share only the offline queue, which tags every action with its section.',
        ],
      },
      {
        heading: 'How trolley stock moves',
        table: [
          ['Add stock', 'regular + n'],
          ['Cook', 'regular − n, cooked + n'],
          ['Sold', 'cooked − n'],
        ],
        body:
          'Customers only buy cooked stock, so selling is blocked until something has been cooked. Cooked stock is derived from the current day’s log, so it resets each midnight; leftovers appear in a 7-day waste panel.',
      },
      {
        heading: 'Offline behaviour',
        body:
          'The app shell and product photos are precached, so the catalogue browses with no connection. Offline sales and restocks are queued with their real timestamps. If a queued action can no longer succeed once synced, for example stock ran out meanwhile, it is surfaced as an error instead of being lost.',
      },
    ],
    screenshots: [{ src: '/alita-flow.png', caption: 'Inventory and sales' }],
    demo: 'component',
  },
};

export const APP_ORDER = ['border-wallet', 'enduata', 'rental', 'alita-flow', 'mpesa', 'shii-ngapi', 'darts'];

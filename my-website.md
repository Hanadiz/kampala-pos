my-website/
│
├── public/                           # Served via CDN / static hosting
│   ├── index.html                    # SPA shell (Alpine + HTMX + PWA)
│   ├── manifest.json                 # PWA: "Kampala POS" installable
│   ├── sw.js                         # Offline cache + sync queue
│   ├── auth/
│   │   └── login.html                # Login + biometric fallback
│   ├── dashboard/
│   │   └── index.html                # Owner: Charts, profit, low stock
│   ├── developer/
│   │   └── index.html                # Logs, API tester, DB viewer
│   ├── management/
│   │   └── index.html                # Manager: Inventory, staff, pricing
│   ├── transactions/
│   │   └── index.html                # Cashier: POS terminal + scanner
│   ├── components/
│   │   ├── navbar.html               # Role-based menu
│   │   ├── sidebar.html              # Collapsible (mobile)
│   │   ├── cart-drawer.html          # Slide-in cart
│   │   ├── receipt.html              # Print template
│   │   └── toast.html                # Success/error alerts
│   └── data/
│       └── content.json              # UI strings (EN, LG)
│
├── src/                              # Source (Vite + ES Modules)
│   ├── js/
│   │   ├── auth/
│   │   │   ├── index.js              # login(), logout(), session
│   │   │   ├── crypto.js             # PBKDF2 + salt
│   │   │   └── session.js            # JWT + role guard
│   │   ├── dashboard/
│   │   │   └── charts.js             # Chart.js + daily sales
│   │   ├── components/
│   │   │   ├── modal.js              # Scanner, payment
│   │   │   └── printer.js            # ESC/POS via Web Serial/USB
│   │   ├── utils/
│   │   │   ├── api.js                # fetch + offline queue (IndexedDB)
│   │   │   ├── storage.js            # Cart + offline sales
│   │   │   └── router.js             # Hash routing + guards
│   │   └── main.js                   # App init, PWA, sync
│   │
│   ├── modules/
│   │   ├── analytics.js              # Owner reports
│   │   ├── inventory.js              # Stock alerts, restock
│   │   └── sales.js                  # Cart, M-Pesa STK, receipt
│   │
│   └── data/
│       ├── users.json                # Mock users (dev only)
│       └── permissions.json          # Role matrix
│
├── assets/                           # Build assets
│   ├── css/
│   │   ├── globals.css               # Reset, fonts, base
│   │   ├── components.css            # Cards, buttons, modals
│   │   └── themes.css                # Light/dark + UGX green
│   ├── images/
│   │   ├── logo.svg
│   │   └── default-product.jpg
│   └── icons/
│       ├── icon-192.png
│       └── icon-512.png
│
├── config/                           # Runtime config
│   ├── roles.js                      # owner, manager, cashier
│   ├── permissions.js                # Fine-grained access
│   └── routes.js                     # Path → role → component
│
├── api/                              # Backend proxy (Node.js / PHP)
│   ├── users.js                      # Login, register
│   ├── sales.js                      # Checkout, M-Pesa webhook
│   └── inventory.js                  # Stock update, logs
│
├── database/                         # Full SQLite + Sync Engine
│   ├── schema/
│   │   ├── 001_init.sql              # users, stores, permissions
│   │   ├── 002_products.sql          # name, price, stock, image
│   │   ├── 003_transactions.sql      # sales, payment_method
│   │   └── 004_inventory.sql         # stock logs, restock
│   ├── migrations/
│   │   ├── 2025-11-06_create_users.js
│   │   └── 2025-11-06_add_stock.js
│   ├── seeds/
│   │   ├── users.json
│   │   ├── products.json
│   │   └── permissions.json
│   ├── config/
│   │   └── index.js                  # SQLite + auto-backup
│   ├── models/
│   │   ├── user.js
│   │   ├── product.js
│   │   ├── transaction.js
│   │   └── inventory.js
│   └── utils/
│       ├── query.js                  # Safe SQL builder
│       └── backup.js                 # Daily export to /backups/
│
├── backups/                          # Auto-generated
│   └── 2025-11-06.db
│
├── deploy/                           # Production deliverables (NEW)
│   ├── apk/                          # PWA as APK (via PWABuilder)
│   │   └── kampala-pos.apk           # Installable on Android
│   ├── mpesa-sandbox/                # M-Pesa Daraja sandbox
│   │   ├── config.json               # Consumer key/secret
│   │   ├── stk-push.js               # STK push simulation
│   │   └── webhook.js                # C2B callback mock
│   └── thermal-print-test/           # Ready-to-print receipt
│       ├── test.html                 # Open in browser → Print
│       └── test.txt                  # Raw ESC/POS commands
│
├── .env                              # DB_PATH, MPESA_KEY, etc.
├── package.json                      # Vite, PWA, sqlite3
├── vite.config.js                    # PWA plugin, dev server
└── README.md                         # Setup, deploy, roles
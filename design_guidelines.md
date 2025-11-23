# PumpWallet Design Guidelines

## Design Approach
**Reference-Based Hybrid**: Draw inspiration from Phantom Wallet's clean interface, Pump.fun's energetic token feeds, and Uniswap's trading UI. Combine crypto-native aesthetics with modern web app patterns, emphasizing trust through clarity while maintaining excitement through dynamic data visualization.

**Core Principles**:
- Financial clarity: All numbers, balances, and transactions must be instantly scannable
- Real-time feedback: Live charts and updates create engagement
- Progressive disclosure: Complex features hidden until needed
- Trust through transparency: Clear transaction flows and wallet states

## Typography

**Font Stack**: 
- Primary: Inter (via Google Fonts) - for UI, numbers, data
- Display: Space Grotesk (via Google Fonts) - for headings, token names
- Monospace: JetBrains Mono - for addresses, transaction hashes

**Hierarchy**:
- Hero/Token Names: text-4xl to text-6xl, font-bold (Space Grotesk)
- Section Headers: text-2xl to text-3xl, font-semibold (Space Grotesk)
- Body/Data: text-base to text-lg, font-medium (Inter)
- Prices/Numbers: text-xl to text-3xl, font-bold, tabular-nums (Inter)
- Labels/Meta: text-sm, font-medium, uppercase tracking-wide
- Wallet Addresses: text-xs to text-sm, font-mono (JetBrains Mono)

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Component padding: p-4 to p-6
- Section spacing: py-12 to py-24
- Grid gaps: gap-4 to gap-8
- Card spacing: p-6 to p-8

**Container Strategy**:
- Main content: max-w-7xl mx-auto
- Dashboard cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Token feed: max-w-6xl, single column for focus
- Chart containers: Full width within section, min-h-96

## Component Library

### Navigation & Header
- Fixed top nav with backdrop blur (sticky top-0)
- Logo + primary navigation + wallet connection button
- Wallet button shows: Abbreviated address (0x1234...5678) + balance + network indicator
- Mobile: Hamburger menu with slide-out drawer

### Dashboard Layout
**Portfolio Overview Card** (top section):
- Large total balance display (text-5xl)
- 24h change percentage with up/down indicators
- Quick action buttons: Send, Receive, Swap, Launch Token
- Mini portfolio composition chart (donut/pie)

**Three-column grid below**:
- Token Holdings (sortable table: Name, Balance, Value, 24h%)
- Recent Transactions (list with status indicators)
- Trending Launches (token cards)

### Token Launch Form
**Multi-step wizard**:
- Step indicators at top
- Form sections: Token Details → Supply & Economics → Upload Image → Review
- Large preview card showing how token will appear
- Prominent "Launch Token" button at bottom (w-full, large size)

### Live Token Feed
**Masonry-style cards**:
- Token image/icon (64x64 or 80x80)
- Token name + symbol
- Current price (large, bold)
- Mini sparkline chart (inline)
- 24h change badge
- Quick buy button
- Market cap and volume below
- Card layout: p-6, rounded-xl, hover lift effect

### Token Detail Page
**Split layout**:
- Left (60%): Large interactive chart with timeframe selector (1H, 4H, 1D, 1W, 1M)
- Right (40%): Trading panel with buy/sell tabs, amount input, price calculation, execute button

**Below chart**:
- Token info tabs: About, Holders, Transactions
- Creator info card
- Social links and contract address (copyable)

### Live Price Chart
- Full-bleed within container
- Candlestick default, line view option
- Real-time price ticker above: Current price (text-3xl) + 24h high/low + volume
- Time selector buttons (pill-shaped toggle group)
- Crosshair on hover with price/time labels
- Volume bars below main chart
- Green/red color coding for up/down (standard financial convention)

### Trading Interface
**Buy/Sell Panel**:
- Tab switcher at top
- Large amount input with token selector dropdown
- Calculated total in secondary currency
- Price impact indicator (if >1%)
- Slippage tolerance setting (collapsed by default)
- Large action button: "Buy [TOKEN]" or "Sell [TOKEN]"
- Recent trades list below (smaller, scrollable)

### Wallet Connection Flow
- Modal overlay with backdrop blur
- Wallet options as large cards with icons
- "Connect Wallet" primary state
- "Connected" state shows address + disconnect option

## Icons
Use **Heroicons** (outline for most UI, solid for emphasis):
- Wallet, chart, arrow-trending-up/down, clock, users, sparkles
- Copy, external-link, check-circle for interactions

## Animations
**Minimal, purposeful**:
- Number transitions (CountUp.js for balances/prices)
- Chart data streaming (smooth line draws)
- Card hover: translate-y-1 + shadow increase
- Loading states: Skeleton screens, not spinners
- Success states: Brief check animation

## Images

**Hero Section**: Yes - include large hero
- Full-width hero (h-screen or min-h-[600px])
- Background: Abstract crypto/blockchain visualization (networks, nodes, gradients)
- Overlay gradient for text readability
- Hero content: Centered text + "Connect Wallet" + "Launch Token" CTAs
- Floating card mockup showing wallet interface (positioned right or bottom-right)

**Token Images**:
- All token cards require icon/image (circular, 64x64 to 80x80)
- Placeholder: Gradient circles with first letter for tokens without images
- Upload interface in token creation flow

**Dashboard Illustrations**:
- Empty states: Friendly illustrations (no tokens, no transactions yet)
- Success/error states: Simple iconography

**Chart Backgrounds**:
- Subtle grid lines
- No distracting imagery - charts are the focus

## Accessibility
- All price changes include aria-labels: "Price up 15% to $1.25"
- Chart data tables for screen readers
- Keyboard navigation for trading inputs
- Focus indicators on all interactive elements
- Sufficient contrast for all text (especially on glassmorphic backgrounds)
- Form validation with clear error messages

## Responsive Breakpoints
- Mobile (base): Single column, stack everything, bottom navigation
- Tablet (md): 2-column grids, side nav appears
- Desktop (lg): Full 3-column layouts, persistent sidebar, expanded chart views
- Chart: Always full-width, height adjusts (min-h-64 mobile, min-h-96 desktop)
# Downside Shield Frontend

A simple, user-friendly interface for the Downside Shield vaults - protecting ETH from market downsides without options jargon.

## 🎯 What is Downside Shield?

Downside Shield is a risk management product for retail ETH holders who:
- Hold ETH spot
- Are not traders
- Fear "What if it dumps while I'm asleep?"
- Are willing to pay a known fee to cap downside

**User mental model:** Retail doesn't think in distributions. They think in worst-case scenarios. This product answers: "What's the maximum I can lose?"

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## ✨ Features

- **Simple Configuration**: Choose protection period (7/14/30 days) and level (-10%/-20%/-30%)
- **Clear Risk Disclosure**: Shows maximum loss, protection cost, and protected value upfront
- **No Options Jargon**: No Greeks, no strikes, just simple protection
- **Responsive Design**: Works on mobile and desktop
- **UI-only Wallet**: Wallet connection is UI-only (no actual integration)

## 🛠 Technology Stack

- **React 19** with TypeScript
- **Vite** for fast builds and development
- **Tailwind CSS v4** for styling
- **Lucide React** for icons

## 📋 User Flow

1. User deposits ETH amount
2. Chooses protection period (7d/14d/30d)
3. Chooses protection level (-10%/-20%/-30%)
4. UI displays:
   - Max loss: −$X
   - Protection cost: $Y
5. User clicks "Activate Protection"

That's it. No options terminology, just simple protection.

## 🏗 Architecture

The frontend is intentionally minimal:
- Single-page application
- No backend API calls (static calculations)
- No actual wallet integration (UI only)
- All calculations done client-side based on simple assumptions

## 🔧 Assumptions

- ETH spot price: $2,000 (static for demo)
- Protection cost: 3% of deposit value
- Protection levels: -10%, -20%, -30%
- Periods: 7, 14, 30 days

## 📁 Project Structure

```
frontend/
├── src/
│   ├── App.tsx          # Main application component
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles with Tailwind
├── public/              # Static assets
├── index.html           # HTML entry point
├── package.json         # Dependencies and scripts
├── tailwind.config.ts   # Tailwind configuration
└── postcss.config.js    # PostCSS configuration
```

## 🎨 Design Principles

1. **Simplicity First**: Remove all unnecessary complexity
2. **Clarity Over Cleverness**: Users should understand every number shown
3. **Risk Transparency**: Highlight maximum losses prominently
4. **Mobile-Friendly**: Retail users might access from phones

## 🔍 Under the Hood Logic

The vault (simplified):
1. Holds user ETH
2. Uses part of it to buy a put option
3. Holds remaining ETH untouched

Example parameters:
- ETH spot: $2,000
- User deposits: 1 ETH
- Protection level: -20%
- Period: 30 days
- Vault buys 1 ETH put at strike = $1,600
- Premium = $60 (example)

## 📝 License

MIT
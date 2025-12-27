Web3 defi Downside Shield vaults, users deposit, protect their spot assets from downsides

very much like options market but needs no brain of an option trading firm

Target user (very specific)

Retail user

Holds ETH or BTC spot

Not a trader
Fear: “What if it dumps while I’m asleep?”
Willing to pay a known fee to cap downside
This is a risk management product, not speculation.

user mental model:
Retail doesn’t think in distributions.
They think in worst-case scenarios.

This product answers:
“What’s the maximum I can lose?”

User-facing behavior, what they see (IMPORTANT)
User flow:

User deposits 1 ETH

Chooses:

Protection period: 7d / 14d / 30d

Protection level: -10% / -20% / -30%

UI shows:

Max loss: −$X

Protection cost: $Y

Clicks “Activate Protection”

That’s it.

No Greeks. No strikes. No jargon.

leave wallet connection as just a UI button, don't bother connecting WalletConnect nor Rainbowkit

What is actually happening under the hood?

This vault:

Holds user ETH

Uses part of it to buy a put option

Holds remaining ETH untouched

Example parameters

ETH spot: $2,000

User deposits: 1 ETH

Protection level: −20%

Period: 30 days

Vault logic:

Buy 1 ETH put

Strike = $1,600

Expiry = now + 30 days

Premium = say $60

## Frontend Implementation

A simple, user-friendly React + TypeScript + Vite frontend has been created to demonstrate the user interface described above.

### Features
- **Simple Configuration**: Choose protection period (7/14/30 days) and level (-10%/-20%/-30%)
- **Clear Risk Disclosure**: Shows maximum loss, protection cost, and protected value upfront
- **No Options Jargon**: No Greeks, no strikes, just simple protection
- **Responsive Design**: Works on mobile and desktop
- **UI-only Wallet**: Wallet connection is UI-only (no actual integration)

### Technology Stack
- React 19 with TypeScript
- Vite for fast builds and development
- Tailwind CSS v4 for styling
- Lucide React for icons

### Getting Started
```bash
cd frontend
npm install
npm run dev
```

The frontend implements exactly the user flow described:
1. User deposits ETH amount
2. Chooses protection period
3. Chooses protection level  
4. UI displays max loss and protection cost
5. User clicks "Activate Protection"

The implementation keeps the interface minimal and focused on the retail user's mental model: "What's the maximum I can lose?"

# Crypto Dashboard

A real-time cryptocurrency dashboard built with Next.js and Tailwind CSS that displays price and funding rate data from Binance and Hyperliquid exchanges.

## Features

- **Real-time Data**: Fetches live crypto prices and funding rates
- **Multiple Exchanges**: Data from Binance (BTC/USDT, ETH/USDT) and Hyperliquid (BTC/USDC)
- **Auto-refresh**: Updates data every 30 seconds automatically
- **Animated Background**: Beautiful gradient animation with floating particles
- **Responsive Design**: Works on desktop and mobile devices
- **Error Handling**: Graceful error handling with fallback displays
- **Modern UI**: Glassmorphism design with hover animations

## Data Sources

- **Binance Spot API**: BTC/USDT and ETH/USDT prices
- **Binance Futures API**: BTC/USDT and ETH/USDT funding rates
- **Hyperliquid API**: BTC/USDC price and funding rate

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── components/
│   ├── AnimatedBackground.tsx  # Animated gradient background
│   ├── CryptoDashboard.tsx     # Main dashboard component
│   └── CryptoTable.tsx         # Data table component
├── services/
│   └── cryptoApi.ts        # API service for fetching crypto data
└── types/
    └── crypto.ts           # TypeScript type definitions
```

## Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **React Hooks**: useState, useEffect for state management
- **Fetch API**: For making HTTP requests to crypto APIs

## API Endpoints Used

- Binance Spot: `https://api.binance.com/api/v3/ticker/price`
- Binance Futures: `https://fapi.binance.com/fapi/v1/premiumIndex`
- Hyperliquid: `https://api.hyperliquid.xyz/info`

## Features Explained

### Auto-refresh
The dashboard automatically fetches new data every 30 seconds using `setInterval` in a `useEffect` hook.

### Error Handling
If any API request fails, the application shows "N/A" for that data point and displays an error message with a retry button.

### Responsive Design
The table is fully responsive and works well on both desktop and mobile devices using Tailwind's responsive utilities.

### Styling
- Prices are displayed in **green** text
- Funding rates are displayed in **red** text
- Table rows have hover animations
- Glassmorphism effect with semi-transparent backgrounds

## Development

The project uses modern React patterns:
- Functional components with hooks
- TypeScript for type safety
- Component-based architecture
- Clean separation of concerns

## Deployment

This project can be deployed to any platform that supports Next.js:
- Vercel (recommended)
- Netlify
- AWS Amplify
- Any Node.js hosting service

## License

This project is open source and available under the MIT License.

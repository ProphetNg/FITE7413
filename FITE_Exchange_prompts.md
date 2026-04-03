# Role: Expert Web3 Frontend & UI/UX Developer

# Project Context
You are tasked with building "FITE Exchange" (or FITE Pay), a Web3 fiat-to-crypto onramp demonstration platform. This is a crucial piece of a Tokenomics course project. It serves as the bridge where users can "convert" real-world currency (USD) into the ecosystem's utility token, **FITE**. The FITE tokens are then used in the project's other simulated platforms (a dessert shop and a travel booking site). 

# Tech Stack
* **Framework:** Vite + React (TypeScript)
* **Styling:** Tailwind CSS (use a clean, modern, fintech aesthetic similar to Stripe or Coinbase)
* **Web3 Integration:** `wagmi` (v2), `viem`, `@tanstack/react-query`
* **Wallet Modal:** `RainbowKit` or `@web3modal/wagmi`

# Constants & Configuration
* **Target Network:** Base Mainnet (Chain ID: 8453)
* **Token Name:** FITE
* **Token Contract Address:** `0x20a0e8a647c7e3a72cb6e88a545a53d969da91a8`
* **Exchange Rate (Simulated):** 1 USD = 100 FITE (Configurable as a constant in the code)

# Functional & UI Requirements

## 1. Web3 Setup & Wallet Connection
* Initialize the Wagmi provider restricted to the **Base Mainnet**.
* Create a sleek navigation bar with a "Connect Wallet" button.
* Once connected, display the user's truncated wallet address and dynamically read their real **FITE Token Balance** using `useReadContract` (ERC20 `balanceOf`).
* Format the balance properly using `viem`'s `formatUnits`.

## 2. The "Exchange" UI (Main Dashboard)
Design a central, centered card layout that acts as the token purchase widget.
* **Conversion Calculator:** * Input A: Fiat amount (e.g., USD).
    * Input B: Token amount (FITE).
    * These should auto-calculate based on the mock exchange rate (e.g., user types 10 USD, FITE input auto-fills with 1000).
* **Payment Method Selector:** Provide visually appealing toggle buttons for simulated payment methods (e.g., "Credit Card", "Bank Transfer").
* **Checkout Button:** A prominent "Buy FITE" button.

## 3. Simulated Transaction Flow (Crucial for Demo)
Since this is a Tokenomics demo, we need to show the *process* of acquiring tokens without a real fiat backend.
* When "Buy FITE" is clicked, trigger a simulated loading state (e.g., "Authorizing Payment...", "Minting Tokens to your wallet...").
* Use `setTimeout` to simulate network delay for about 3 seconds.
* Upon completion, show a beautiful Success state/Modal (e.g., "Successfully purchased 1000 FITE! You can now use these at the Dessert Shop or Travel Platform.").

## 4. Tokenomics Education Section (Optional but recommended)
* Below the exchange widget, add a small, elegant section explaining the FITE Tokenomics (e.g., "Why FITE?", "Zero gas fees on platform purchases", etc.) using dummy text that the user can replace later.

# Execution Plan (Output Request)
Please provide the complete, ready-to-run code for this demo. Output the following files systematically:
1.  `package.json` (with all required dependencies).
2.  `tailwind.config.js` and `postcss.config.js`.
3.  `src/Web3Provider.tsx` (Wagmi/RainbowKit configuration).
4.  `src/abi/FITE.ts` (Minimal ERC20 ABI containing `balanceOf`).
5.  `src/App.tsx` (The main page layout).
6.  `src/components/ExchangeWidget.tsx` (The core calculator and checkout flow).

Ensure the code is robust, handles disconnected states gracefully (e.g., prompt user to connect wallet before allowing them to click "Buy"), and looks highly professional.
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount, useReadContract } from 'wagmi';
import { formatUnits } from 'viem';
import { FITE_ADDRESS, FITE_ABI } from './abi/FITE';
import { PaymentWidget } from './components/PaymentWidget';
import { RecentActivity } from './components/RecentActivity';
import { WalletCards } from 'lucide-react';

function App() {
  const { address, isConnected } = useAccount();

  const { data: balance } = useReadContract({
    address: FITE_ADDRESS as `0x${string}`,
    abi: FITE_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: {
      enabled: isConnected && !!address,
    }
  });

  const formattedBalance = balance !== undefined ? formatUnits(balance as bigint, 18) : '0.00';

  return (
    <div className="min-h-screen bg-background text-gray-100 font-sans flex flex-col pt-4">
      {/* Navbar Minimalist */}
      <nav className="flex items-center justify-between px-8 py-4 w-full max-w-7xl mx-auto z-10 mb-6">
        <div className="flex items-center space-x-3 cursor-pointer group">
          <div className="bg-gradient-to-br from-primary to-blue-600 text-white rounded-xl p-2.5 shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform ring-1 ring-white/10">
            <WalletCards className="w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            FITE<span className="font-medium text-gray-500">Pay</span>
          </span>
        </div>
        
        <div className="flex items-center space-x-4">
          {isConnected && (
            <div className="hidden md:flex items-center bg-[#151b24] px-5 py-2.5 rounded-2xl border border-gray-800 shadow-inner">
              <span className="text-gray-500 text-sm font-medium mr-3">Available Balance</span>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-white text-lg tracking-tight">{formattedBalance}</span>
                <span className="text-accent text-xs font-bold leading-none mt-1">FITE</span>
              </div>
            </div>
          )}
          <ConnectButton 
            chainStatus="icon"
            showBalance={false}
          />
        </div>
      </nav>

      <main className="flex-grow w-full max-w-7xl mx-auto px-4 lg:px-8 relative z-1 mb-12">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10 mix-blend-screen pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px] -z-10 mix-blend-screen pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
          
          {/* Left Column: Dashboard Elements */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <RecentActivity />
            
            {/* Tokenomics Context Card */}
            <div className="glass rounded-2xl p-6 border-l-4 border-l-primary flex items-start gap-4">
              <div className="flex-grow">
                <h4 className="text-lg font-bold text-gray-200 mb-1">Zero-Fee Ecosystem</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  FITE is the native utility token for our next-gen applications. Top up your FITE Pay wallet here using secure fiat channels to enjoy instant, gas-less transactions at our Dessert Shop and Travel platforms.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Fiat Onramp / Payment Gateway */}
          <div className="lg:col-span-5 relative">
            <PaymentWidget />
          </div>

        </div>
      </main>
      
      <footer className="py-6 text-center text-xs text-gray-600 font-medium">
        &copy; {new Date().getFullYear()} FITE Global Payments Network. Testnet Demo Environment.
      </footer>
    </div>
  )
}

export default App

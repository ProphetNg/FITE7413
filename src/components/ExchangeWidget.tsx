import { useState } from 'react';
import { useAccount } from 'wagmi';
import { ArrowDownLeft, CheckCircle2, ChevronDown, CreditCard, Landmark, Loader2 } from 'lucide-react';

const EXCHANGE_RATE = 100; // 1 USD = 100 FITE

export function ExchangeWidget() {
  const { isConnected } = useAccount();
  
  const [usdAmount, setUsdAmount] = useState<string>('');
  const [fiteAmount, setFiteAmount] = useState<string>('');
  
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank'>('card');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [loadingText, setLoadingText] = useState('Authorizing Payment...');

  // Auto-calculate conversions
  const handleUsdChange = (val: string) => {
    // allow only numbers and decimals
    if (!/^\d*\.?\d*$/.test(val)) return;
    setUsdAmount(val);
    if (!val) {
      setFiteAmount('');
      return;
    }
    const numVal = parseFloat(val);
    setFiteAmount(!isNaN(numVal) ? (numVal * EXCHANGE_RATE).toString() : '');
  };

  const handleFiteChange = (val: string) => {
    if (!/^\d*\.?\d*$/.test(val)) return;
    setFiteAmount(val);
    if (!val) {
      setUsdAmount('');
      return;
    }
    const numVal = parseFloat(val);
    setUsdAmount(!isNaN(numVal) ? (numVal / EXCHANGE_RATE).toString() : '');
  };

  const handleBuy = () => {
    if (!isConnected || !usdAmount || parseFloat(usdAmount) <= 0) return;
    
    setStatus('loading');
    setLoadingText('Authorizing Payment...');
    
    // Simulate multi-step transaction process
    setTimeout(() => {
      setLoadingText('Minting Tokens to your wallet...');
      
      setTimeout(() => {
        setStatus('success');
      }, 1500);
      
    }, 1500);
  };

  const resetForm = () => {
    setStatus('idle');
    setUsdAmount('');
    setFiteAmount('');
  };

  if (status === 'success') {
    return (
      <div className="glass rounded-3xl p-8 flex flex-col items-center text-center shadow-2xl shadow-primary/20 transform transition-all duration-500 hover:scale-[1.02]">
        <div className="bg-green-500/20 p-4 rounded-full mb-4 ring-4 ring-green-500/10">
          <CheckCircle2 className="w-12 h-12 text-green-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Purchase Successful!</h2>
        <p className="text-gray-300 mb-6">
          You have successfully purchased <span className="font-bold text-accent">{fiteAmount} FITE</span>. 
          You can now use these at the Dessert Shop or Travel Platform.
        </p>
        <button 
          onClick={resetForm}
          className="w-full bg-secondary hover:bg-gray-700 text-white font-semibold py-3 rounded-xl transition-colors"
        >
          Buy More FITE
        </button>
      </div>
    );
  }

  return (
    <div className="glass rounded-3xl p-6 shadow-2xl shadow-primary/10">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl text-gray-100 font-semibold tracking-wide">Buy FITE Token</h2>
      </div>

      <div className="space-y-4 relative">
        {/* You Pay Section */}
        <div className="bg-[#151b24] p-4 rounded-2xl border border-gray-800 transition-colors focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/50">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>You pay</span>
          </div>
          <div className="flex items-center justify-between">
            <input 
              type="text" 
              placeholder="0.00" 
              value={usdAmount}
              onChange={(e) => handleUsdChange(e.target.value)}
              className="bg-transparent text-3xl font-semibold outline-none w-full text-white placeholder-gray-600"
              disabled={status === 'loading'}
            />
            <div className="flex items-center gap-2 bg-secondary px-3 py-1.5 rounded-full border border-gray-700 flex-shrink-0 cursor-default">
              <span className="font-semibold text-white">USD</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Swap Icon */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center -mt-1 p-2 rounded-full bg-[#151b24] border-[4px] border-[#1f2937] hover:bg-primary/20 transition-colors group z-10 cursor-pointer">
          <ArrowDownLeft className="w-4 h-4 text-primary group-hover:text-accent transform transition-transform group-hover:-rotate-90" />
        </div>

        {/* You Receive Section */}
        <div className="bg-[#151b24] p-4 rounded-2xl border border-gray-800 transition-colors focus-within:border-accent/50 focus-within:ring-1 focus-within:ring-accent/50">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>You receive</span>
            <span className="text-accent text-xs bg-accent/10 px-2 py-0.5 rounded-md">Rate: $1 = {EXCHANGE_RATE} FITE</span>
          </div>
          <div className="flex items-center justify-between">
            <input 
              type="text" 
              placeholder="0.00" 
              value={fiteAmount}
              onChange={(e) => handleFiteChange(e.target.value)}
              className="bg-transparent text-3xl font-semibold outline-none w-full text-white placeholder-gray-600"
              disabled={status === 'loading'}
            />
            <div className="flex items-center gap-2 bg-secondary px-3 py-1.5 rounded-full border border-gray-700 flex-shrink-0 cursor-default">
              <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center text-[10px] font-bold">F</div>
              <span className="font-semibold text-white">FITE</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Payment Method */}
      <div className="mt-6">
        <div className="text-sm text-gray-400 mb-3">Pay with</div>
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => setPaymentMethod('card')}
            disabled={status === 'loading'}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border transition-all ${
              paymentMethod === 'card' 
                ? 'bg-primary/10 border-primary text-blue-400' 
                : 'bg-secondary border-gray-700 hover:bg-gray-700 text-gray-300'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span className="font-medium text-sm">Credit Card</span>
          </button>
          <button 
            onClick={() => setPaymentMethod('bank')}
            disabled={status === 'loading'}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border transition-all ${
              paymentMethod === 'bank' 
                ? 'bg-primary/10 border-primary text-blue-400' 
                : 'bg-secondary border-gray-700 hover:bg-gray-700 text-gray-300'
            }`}
          >
            <Landmark className="w-4 h-4" />
            <span className="font-medium text-sm">Bank Transfer</span>
          </button>
        </div>
      </div>

      {/* Checkout Button */}
      <div className="mt-8">
        {!isConnected ? (
          <button 
            disabled
            className="w-full bg-gray-700 text-gray-400 font-bold text-lg py-4 rounded-xl cursor-not-allowed flex items-center justify-center gap-2"
          >
            Connect Wallet to Buy
          </button>
        ) : (
          <button 
            onClick={handleBuy}
            disabled={status === 'loading' || !usdAmount || parseFloat(usdAmount) <= 0}
            className={`w-full font-bold text-lg py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2
              ${(status === 'loading' || !usdAmount || parseFloat(usdAmount) <= 0)
                ? 'bg-blue-600/50 cursor-not-allowed text-white/70' 
                : 'bg-primary hover:bg-blue-600 text-white hover:scale-[1.01] hover:shadow-blue-500/25'
              }
            `}
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>{loadingText}</span>
              </>
            ) : (
              `Buy ${fiteAmount ? parseFloat(fiteAmount).toLocaleString() : ''} FITE`
            )}
          </button>
        )}
      </div>
    </div>
  );
}

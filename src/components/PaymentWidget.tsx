import { useState } from 'react';
import { useAccount } from 'wagmi';
import { CheckCircle2, ChevronDown, CreditCard, Landmark, Loader2, ArrowRight } from 'lucide-react';

const EXCHANGE_RATE = 100; // 1 USD = 100 FITE

export function PaymentWidget() {
  const { isConnected } = useAccount();
  
  const [usdAmount, setUsdAmount] = useState<string>('100');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank'>('card');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleUsdChange = (val: string) => {
    if (!/^\d*\.?\d*$/.test(val)) return;
    setUsdAmount(val);
  };

  const handleBuy = () => {
    if (!isConnected || !usdAmount || parseFloat(usdAmount) <= 0) return;
    
    setStatus('loading');
    
    setTimeout(() => {
      setStatus('success');
    }, 2500);
  };

  const resetForm = () => {
    setStatus('idle');
    setUsdAmount('100');
  };

  const fiteAmount = usdAmount ? (parseFloat(usdAmount) * EXCHANGE_RATE).toFixed(2) : '0.00';

  if (status === 'success') {
    return (
      <div className="glass rounded-3xl p-8 flex flex-col items-center text-center shadow-2xl shadow-primary/20 transform transition-all duration-500 hover:scale-[1.01]">
        <div className="bg-green-500/20 p-4 rounded-full mb-4 ring-4 ring-green-500/10">
          <CheckCircle2 className="w-12 h-12 text-green-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Fund Added Successfully!</h2>
        <p className="text-gray-300 mb-6 text-sm">
          Your wallet has been credited with <span className="font-bold text-accent">{fiteAmount} FITE</span>. 
          You can now seamlessly checkout at our simulated ecosystem partners.
        </p>
        <button 
          onClick={resetForm}
          className="w-full bg-secondary hover:bg-gray-700 text-white font-semibold py-3 rounded-xl transition-colors"
        >
          Top Up More
        </button>
      </div>
    );
  }

  return (
    <div className="glass rounded-3xl p-6 shadow-2xl flex flex-col justify-between min-h-[500px]">
      <div>
        <div className="mb-6">
          <h2 className="text-2xl text-gray-100 font-bold tracking-tight">Fund your Wallet</h2>
          <p className="text-sm text-gray-400 mt-1">Add fiat to instantly mint FITE utility tokens.</p>
        </div>

        <div className="space-y-6">
          {/* Amount Input */}
          <div>
            <label className="text-sm font-medium text-gray-400 mb-2 block">Top-up Amount (USD)</label>
            <div className="bg-[#151b24] p-4 rounded-2xl border border-gray-800 transition-colors focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/50 flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-2xl font-medium">$</span>
                <input 
                  type="text" 
                  placeholder="0.00" 
                  value={usdAmount}
                  onChange={(e) => handleUsdChange(e.target.value)}
                  className="bg-transparent text-3xl font-bold outline-none w-full text-white placeholder-gray-600 px-2"
                  disabled={status === 'loading'}
                />
                <div className="flex items-center gap-2 bg-secondary px-3 py-1.5 rounded-full border border-gray-700 flex-shrink-0 cursor-default shadow-inner">
                  <span className="font-semibold text-white text-sm">USD</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <label className="text-sm font-medium text-gray-400 mb-2 block">Payment Method</label>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => setPaymentMethod('card')}
                disabled={status === 'loading'}
                className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border transition-all ${
                  paymentMethod === 'card' 
                    ? 'bg-primary/10 border-primary text-blue-400' 
                    : 'bg-secondary border-gray-800 hover:bg-gray-700 text-gray-400 hover:text-gray-200'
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
                    : 'bg-secondary border-gray-800 hover:bg-gray-700 text-gray-400 hover:text-gray-200'
                }`}
              >
                <Landmark className="w-4 h-4" />
                <span className="font-medium text-sm">Bank Transfer</span>
              </button>
            </div>
          </div>

          {/* Checkout Summary */}
          <div className="bg-[#151b24] rounded-xl p-4 border border-gray-800 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Exchange Rate</span>
              <span className="text-gray-200 font-medium">1 USD = {EXCHANGE_RATE} FITE</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Network Fee</span>
              <span className="text-green-400 font-medium tracking-wide border border-green-500/20 bg-green-500/10 px-2 py-0.5 rounded-md text-xs uppercase">Zero Gas</span>
            </div>
            <div className="h-px bg-gray-800 w-full my-2"></div>
            <div className="flex justify-between items-center text-lg">
              <span className="text-gray-300 font-medium">You Receive</span>
              <div className="flex items-center gap-2">
                <span className="text-accent font-bold">{parseFloat(usdAmount || '0') > 0 ? fiteAmount : '0.00'}</span>
                <span className="text-white text-sm font-semibold bg-primary rounded px-1.5 py-0.5">FITE</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Button */}
      <div className="mt-8">
        {!isConnected ? (
          <button 
            disabled
            className="w-full bg-secondary/80 text-gray-400 font-bold py-4 rounded-xl cursor-not-allowed flex items-center justify-center gap-2 shadow-inner border border-gray-700/50"
          >
            Connect Wallet to Proceed
          </button>
        ) : (
          <button 
            onClick={handleBuy}
            disabled={status === 'loading' || !usdAmount || parseFloat(usdAmount) <= 0}
            className={`w-full font-bold text-lg py-4 rounded-xl transition-all shadow-xl flex items-center justify-center gap-2 group
              ${(status === 'loading' || !usdAmount || parseFloat(usdAmount) <= 0)
                ? 'bg-primary/50 cursor-not-allowed text-white/50 border border-primary/20' 
                : 'bg-primary hover:bg-blue-500 text-white hover:scale-[1.01] hover:shadow-blue-500/30'
              }
            `}
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Processing Payment...</span>
              </>
            ) : (
              <>
                <span>Pay ${usdAmount ? parseFloat(usdAmount).toFixed(2) : '0.00'}</span>
                <ArrowRight className="w-5 h-5 text-blue-200 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

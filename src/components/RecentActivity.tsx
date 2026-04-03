import { Coffee, ShieldCheck, Plane, Wallet } from 'lucide-react';

const mockTransactions = [
  {
    id: 1,
    title: 'Strawberry Shortcake',
    merchant: 'Dessert Shop Ecosystem',
    amount: '-45.00',
    type: 'spend',
    timestamp: '2 hours ago',
    icon: Coffee,
    color: 'text-pink-400',
    bg: 'bg-pink-400/10 border-pink-400/20'
  },
  {
    id: 2,
    title: 'Wallet Top Up',
    merchant: 'FITE Pay Onramp',
    amount: '+5,000.00',
    type: 'deposit',
    timestamp: 'Yesterday',
    icon: Wallet,
    color: 'text-green-400',
    bg: 'bg-green-400/10 border-green-400/20'
  },
  {
    id: 3,
    title: 'Flight Ticket (NYC -> TYO)',
    merchant: 'Travel Booking Demo',
    amount: '-8,500.00',
    type: 'spend',
    timestamp: 'Oct 24, 2024',
    icon: Plane,
    color: 'text-blue-400',
    bg: 'bg-blue-400/10 border-blue-400/20'
  },
  {
    id: 4,
    title: 'Matcha Latte',
    merchant: 'Dessert Shop Ecosystem',
    amount: '-15.00',
    type: 'spend',
    timestamp: 'Oct 22, 2024',
    icon: Coffee,
    color: 'text-pink-400',
    bg: 'bg-pink-400/10 border-pink-400/20'
  }
];

export function RecentActivity() {
  return (
    <div className="glass rounded-3xl p-6 shadow-2xl flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-100">Recent Activity</h3>
        <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-md font-semibold ring-1 ring-primary/30">FITE Network</span>
      </div>

      <div className="flex-grow space-y-4">
        {mockTransactions.map((tx) => (
          <div key={tx.id} className="flex items-center justify-between p-3 hover:bg-gray-800/30 rounded-xl transition-colors border border-transparent hover:border-gray-800">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-full border ${tx.bg}`}>
                <tx.icon className={`w-5 h-5 ${tx.color}`} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-200">{tx.title}</h4>
                <div className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                  <span>{tx.merchant}</span>
                  <span>•</span>
                  <span>{tx.timestamp}</span>
                </div>
              </div>
            </div>
            <div className={`font-bold text-sm text-right ${tx.type === 'deposit' ? 'text-green-400' : 'text-gray-100'}`}>
              <div>{tx.amount}</div>
              <div className="text-[10px] text-gray-500 opacity-60 font-medium">FITE</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-4 border-t border-gray-800/50 flex items-center justify-center gap-2 text-xs text-gray-500">
        <ShieldCheck className="w-4 h-4 text-green-500/70" />
        Protected by FITE Escrow Protocol
      </div>
    </div>
  );
}

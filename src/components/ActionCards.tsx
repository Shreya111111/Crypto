import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Plus,
  ArrowUpDown,
  TrendingUp,
  Gift,
  Users,
  CreditCard,
  Wallet,
  BarChart3
} from 'lucide-react';

export const ActionCards = () => {
  const actions = [
    {
      title: 'Buy Crypto',
      description: 'Purchase cryptocurrency with fiat',
      icon: Plus,
      color: 'bg-blue-500',
      action: () => console.log('Buy crypto')
    },
    {
      title: 'Trade',
      description: 'Exchange cryptocurrencies',
      icon: ArrowUpDown,
      color: 'bg-green-500',
      action: () => console.log('Trade')
    },
    {
      title: 'Earn',
      description: 'Stake and earn rewards',
      icon: TrendingUp,
      color: 'bg-purple-500',
      action: () => console.log('Earn')
    },
    {
      title: 'Rewards',
      description: 'Claim your rewards',
      icon: Gift,
      color: 'bg-yellow-500',
      action: () => console.log('Rewards')
    },
    {
      title: 'Referral',
      description: 'Invite friends and earn',
      icon: Users,
      color: 'bg-pink-500',
      action: () => console.log('Referral')
    },
    {
      title: 'Deposit',
      description: 'Add funds to your account',
      icon: CreditCard,
      color: 'bg-indigo-500',
      action: () => console.log('Deposit')
    },
    {
      title: 'Withdraw',
      description: 'Transfer funds out',
      icon: Wallet,
      color: 'bg-red-500',
      action: () => console.log('Withdraw')
    },
    {
      title: 'Analytics',
      description: 'View trading analytics',
      icon: BarChart3,
      color: 'bg-teal-500',
      action: () => console.log('Analytics')
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {actions.map((action, index) => {
        const Icon = action.icon;
        return (
          <Card key={index} className="bg-gray-900 border-gray-700 hover:bg-gray-800 transition-colors cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${action.color}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-1">{action.title}</h3>
                  <p className="text-sm text-gray-400">{action.description}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="w-full mt-4 text-yellow-400 hover:text-yellow-300 hover:bg-gray-700"
                onClick={action.action}
              >
                Get Started
              </Button>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

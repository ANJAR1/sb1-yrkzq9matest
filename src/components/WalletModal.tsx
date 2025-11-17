import { X } from 'lucide-react';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectWallet: (wallet: string) => Promise<void>;
  isConnecting: boolean;
}

const WALLETS = [
  {
    id: 'metamask',
    name: 'MetaMask',
    icon: '🦊',
    description: 'Connect to your MetaMask wallet',
  },
  {
    id: 'walletconnect',
    name: 'WalletConnect',
    icon: '🔗',
    description: 'Scan with WalletConnect to connect',
  },
  {
    id: 'coinbase',
    name: 'Coinbase Wallet',
    icon: '◎',
    description: 'Connect to Coinbase Wallet',
  },
  {
    id: 'brave',
    name: 'Brave Wallet',
    icon: '🦁',
    description: 'Connect to Brave Wallet',
  },
  {
    id: 'rabby',
    name: 'Rabby Wallet',
    icon: '🐰',
    description: 'Connect to Rabby Wallet',
  },
  {
    id: 'ledger',
    name: 'Ledger Live',
    icon: '🔐',
    description: 'Connect to Ledger Live',
  },
];

export default function WalletModal({ isOpen, onClose, onSelectWallet, isConnecting }: WalletModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <h2 className="text-2xl font-bold text-white">Connect Wallet</h2>
          <button
            onClick={onClose}
            disabled={isConnecting}
            className="text-gray-400 hover:text-white transition-colors disabled:opacity-50"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-3">
          {WALLETS.map((wallet) => (
            <button
              key={wallet.id}
              onClick={() => onSelectWallet(wallet.id)}
              disabled={isConnecting}
              className="w-full bg-slate-700 hover:bg-slate-600 disabled:bg-slate-700 disabled:opacity-50 border border-slate-600 hover:border-blue-500 rounded-lg p-4 transition-all text-left disabled:cursor-not-allowed"
            >
              <div className="flex items-center gap-4">
                <div className="text-4xl">{wallet.icon}</div>
                <div className="flex-1">
                  <div className="font-semibold text-white">{wallet.name}</div>
                  <div className="text-sm text-gray-400">{wallet.description}</div>
                </div>
                {isConnecting && (
                  <div className="animate-spin">
                    <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full"></div>
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        <div className="px-6 pb-6 pt-4 border-t border-slate-700">
          <p className="text-xs text-gray-400">
            New to Ethereum wallets?{' '}
            <a
              href="https://ethereum.org/en/wallets/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              Learn more
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

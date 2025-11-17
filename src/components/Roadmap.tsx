import { CheckCircle, Circle, Target } from 'lucide-react';

export default function Roadmap() {
  const phases = [
    {
      phase: 'Phase 1',
      title: 'Foundation',
      status: 'completed',
      items: [
        'Smart contract development',
        'Security audit completion',
        'Website launch',
        'Community building'
      ]
    },
    {
      phase: 'Phase 2',
      title: 'Presale Launch',
      status: 'active',
      items: [
        'Presale stage 1 launch',
        'Marketing campaign',
        'Partnership announcements',
        'Whitepaper release'
      ]
    },
    {
      phase: 'Phase 3',
      title: 'Exchange Listing',
      status: 'upcoming',
      items: [
        'DEX listing (PancakeSwap/Uniswap)',
        'CoinGecko & CoinMarketCap listing',
        'CEX partnerships',
        'Staking platform launch'
      ]
    },
    {
      phase: 'Phase 4',
      title: 'Ecosystem Growth',
      status: 'upcoming',
      items: [
        'NFT marketplace launch',
        'Mobile app development',
        'Cross-chain bridge',
        'Major CEX listings'
      ]
    }
  ];

  return (
    <div className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-purple-500/20 border border-purple-400/30 rounded-full px-4 py-2 mb-4">
            <Target className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-400">Our Journey</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Roadmap
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Our strategic plan for building the future of DeFi
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-slate-700 hidden lg:block"></div>

          <div className="space-y-12">
            {phases.map((phase, index) => (
              <div
                key={index}
                className={`relative ${
                  index % 2 === 0 ? 'lg:pr-1/2 lg:text-right' : 'lg:pl-1/2'
                }`}
              >
                <div className="lg:w-1/2 relative">
                  <div className="absolute top-8 hidden lg:block">
                    {index % 2 === 0 ? (
                      <div className="absolute right-0 transform translate-x-1/2">
                        {phase.status === 'completed' && (
                          <CheckCircle className="w-8 h-8 text-green-500 bg-slate-900" />
                        )}
                        {phase.status === 'active' && (
                          <div className="relative">
                            <Circle className="w-8 h-8 text-blue-500 bg-slate-900" />
                            <div className="absolute inset-0 animate-ping">
                              <Circle className="w-8 h-8 text-blue-500" />
                            </div>
                          </div>
                        )}
                        {phase.status === 'upcoming' && (
                          <Circle className="w-8 h-8 text-slate-600 bg-slate-900" />
                        )}
                      </div>
                    ) : (
                      <div className="absolute left-0 transform -translate-x-1/2">
                        {phase.status === 'completed' && (
                          <CheckCircle className="w-8 h-8 text-green-500 bg-slate-900" />
                        )}
                        {phase.status === 'active' && (
                          <div className="relative">
                            <Circle className="w-8 h-8 text-blue-500 bg-slate-900" />
                            <div className="absolute inset-0 animate-ping">
                              <Circle className="w-8 h-8 text-blue-500" />
                            </div>
                          </div>
                        )}
                        {phase.status === 'upcoming' && (
                          <Circle className="w-8 h-8 text-slate-600 bg-slate-900" />
                        )}
                      </div>
                    )}
                  </div>

                  <div
                    className={`bg-slate-800 border ${
                      phase.status === 'completed'
                        ? 'border-green-500/50'
                        : phase.status === 'active'
                        ? 'border-blue-500/50'
                        : 'border-slate-700'
                    } rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300 ${
                      phase.status === 'active' ? 'shadow-lg shadow-blue-500/20' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-4 lg:hidden">
                      {phase.status === 'completed' && (
                        <CheckCircle className="w-6 h-6 text-green-500" />
                      )}
                      {phase.status === 'active' && (
                        <div className="relative">
                          <Circle className="w-6 h-6 text-blue-500" />
                          <div className="absolute inset-0 animate-ping">
                            <Circle className="w-6 h-6 text-blue-500" />
                          </div>
                        </div>
                      )}
                      {phase.status === 'upcoming' && (
                        <Circle className="w-6 h-6 text-slate-600" />
                      )}
                    </div>

                    <div className="mb-2">
                      <span
                        className={`text-sm font-semibold ${
                          phase.status === 'completed'
                            ? 'text-green-400'
                            : phase.status === 'active'
                            ? 'text-blue-400'
                            : 'text-gray-500'
                        }`}
                      >
                        {phase.phase}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">{phase.title}</h3>

                    <ul className="space-y-2">
                      {phase.items.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className={`flex items-start gap-2 ${
                            index % 2 === 0 ? 'lg:flex-row-reverse lg:text-right' : ''
                          }`}
                        >
                          <span
                            className={`mt-1 ${
                              phase.status === 'completed'
                                ? 'text-green-400'
                                : phase.status === 'active'
                                ? 'text-blue-400'
                                : 'text-gray-600'
                            }`}
                          >
                            •
                          </span>
                          <span
                            className={`${
                              phase.status === 'completed'
                                ? 'text-gray-300'
                                : phase.status === 'active'
                                ? 'text-gray-300'
                                : 'text-gray-500'
                            }`}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
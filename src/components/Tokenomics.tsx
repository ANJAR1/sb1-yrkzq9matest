import { PieChart } from 'lucide-react';

export default function Tokenomics() {
  const distribution = [
    { label: 'Presale', percentage: 40, color: 'bg-blue-500' },
    { label: 'Liquidity', percentage: 30, color: 'bg-cyan-500' },
    { label: 'Marketing', percentage: 15, color: 'bg-purple-500' },
    { label: 'Team', percentage: 10, color: 'bg-green-500' },
    { label: 'Reserve', percentage: 5, color: 'bg-yellow-500' }
  ];

  return (
    <div className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-2 mb-4">
            <PieChart className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium text-blue-400">Token Distribution</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Tokenomics
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Fair and transparent token allocation designed for long-term success
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative w-full max-w-md mx-auto aspect-square">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur-3xl opacity-20"></div>

                <svg viewBox="0 0 200 200" className="w-full h-full relative z-10">
                  <circle cx="100" cy="100" r="80" fill="none" stroke="#1e293b" strokeWidth="40"/>

                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="40"
                    strokeDasharray="201.06 502.65"
                    transform="rotate(-90 100 100)"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth="40"
                    strokeDasharray="150.8 502.65"
                    transform="rotate(54 100 100)"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#a855f7"
                    strokeWidth="40"
                    strokeDasharray="75.4 502.65"
                    transform="rotate(162 100 100)"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#22c55e"
                    strokeWidth="40"
                    strokeDasharray="50.27 502.65"
                    transform="rotate(216 100 100)"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#eab308"
                    strokeWidth="40"
                    strokeDasharray="25.13 502.65"
                    transform="rotate(252 100 100)"
                  />

                  <circle cx="100" cy="100" r="55" fill="#0f172a"/>

                  <text x="100" y="95" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">
                    Total Supply
                  </text>
                  <text x="100" y="115" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold">
                    1B
                  </text>
                </svg>
              </div>
            </div>

            <div className="space-y-4">
              {distribution.map((item, index) => (
                <div key={index} className="bg-slate-800 border border-slate-700 rounded-xl p-5 hover:border-blue-500/50 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded ${item.color}`}></div>
                      <span className="text-white font-semibold text-lg">{item.label}</span>
                    </div>
                    <span className="text-2xl font-bold text-white">{item.percentage}%</span>
                  </div>
                  <div className="relative h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} transition-all duration-1000`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 text-center">
              <div className="text-sm text-gray-400 mb-2">Initial Market Cap</div>
              <div className="text-3xl font-bold text-white">$100K</div>
            </div>
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 text-center">
              <div className="text-sm text-gray-400 mb-2">Estimated Listing Price</div>
              <div className="text-3xl font-bold text-green-400">$0.0003</div>
            </div>
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 text-center">
              <div className="text-sm text-gray-400 mb-2">Listing Date</div>
              <div className="text-3xl font-bold text-blue-400">Q1 2026</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
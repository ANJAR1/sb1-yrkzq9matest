import { Shield, Zap, Users, Lock, TrendingUp, Award } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Shield,
      title: 'Fully Audited',
      description:
        'Smart contracts audited by leading security firms to ensure your investment is safe.',
      color: 'blue',
    },
    {
      icon: Lock,
      title: 'Liquidity Locked',
      description:
        'Liquidity permanently locked for 2 years, providing stability and trust.',
      color: 'green',
    },
    {
      icon: Users,
      title: 'Community Driven',
      description:
        'Governance token allows holders to vote on key decisions and future developments.',
      color: 'purple',
    },
    {
      icon: Zap,
      title: 'Instant Rewards',
      description:
        'Earn passive income through automatic redistribution to all holders.',
      color: 'yellow',
    },
    {
      icon: TrendingUp,
      title: 'Deflationary',
      description:
        'Built-in burn mechanism reduces supply over time, increasing token value.',
      color: 'red',
    },
    {
      icon: Award,
      title: 'Staking Rewards',
      description:
        'Stake your tokens to earn up to 150% APY with our innovative staking protocol.',
      color: 'cyan',
    },
  ];

  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    purple: 'from-purple-500 to-purple-600',
    yellow: 'from-yellow-500 to-yellow-600',
    red: 'from-red-500 to-red-600',
    cyan: 'from-cyan-500 to-cyan-600',
  };

  return (
    <div id="about" className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose Bonkbear?
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Built with security, transparency, and community at its core
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105 group"
            >
              <div
                className={`w-14 h-14 bg-gradient-to-br ${
                  colorClasses[feature.color as keyof typeof colorClasses]
                } rounded-lg flex items-center justify-center mb-4 group-hover:shadow-lg transition-shadow`}
              >
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

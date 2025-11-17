import { useState, useEffect } from 'react';
import { Users, Twitter, Linkedin, Mail } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

interface TeamMember {
  id: string;
  name: string;
  position: string;
  bio: string;
  image_url: string;
  twitter?: string;
  linkedin?: string;
  order: number;
}

export default function Team() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  const fetchTeamMembers = async () => {
    try {
      const supabase = createClient(
        import.meta.env.VITE_SUPABASE_URL || '',
        import.meta.env.VITE_SUPABASE_ANON_KEY || ''
      );

      const { data, error } = await supabase
        .from('team_members')
        .select('*')
        .order('order', { ascending: true });

      if (error) throw error;
      setMembers(data || []);
    } catch (error) {
      console.error('Error fetching team members:', error);
      setMembers([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-400/30 rounded-full px-4 py-2 mb-4">
            <Users className="w-4 h-4 text-green-400" />
            <span className="text-sm font-medium text-green-400">Meet the Team</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Experienced & Dedicated
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Our team brings decades of combined experience in blockchain, finance, and community building
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-gray-400">Loading team members...</div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {members.map((member) => (
              <div
                key={member.id}
                className="group bg-slate-800 border border-slate-700 rounded-xl overflow-hidden hover:border-green-500/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900">
                  {member.image_url ? (
                    <img
                      src={member.image_url}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-600">
                      <Users className="w-16 h-16" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-green-400 font-semibold mb-3">{member.position}</p>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {member.bio}
                  </p>

                  <div className="flex gap-3 pt-4 border-t border-slate-700">
                    {member.twitter && (
                      <a
                        href={`https://twitter.com/${member.twitter}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 bg-slate-700 hover:bg-blue-500 rounded-lg flex items-center justify-center transition-colors"
                        title="Twitter"
                      >
                        <Twitter className="w-4 h-4 text-white" />
                      </a>
                    )}
                    {member.linkedin && (
                      <a
                        href={`https://linkedin.com/in/${member.linkedin}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 bg-slate-700 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors"
                        title="LinkedIn"
                      >
                        <Linkedin className="w-4 h-4 text-white" />
                      </a>
                    )}
                    <button
                      onClick={() => {
                        const email = `contact+${member.name.toLowerCase().replace(' ', '.')}@moondoge.com`;
                        window.location.href = `mailto:${email}`;
                      }}
                      className="w-9 h-9 bg-slate-700 hover:bg-green-500 rounded-lg flex items-center justify-center transition-colors ml-auto"
                      title="Email"
                    >
                      <Mail className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && members.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No team members found.</p>
          </div>
        )}

        <div className="mt-16 bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-xl p-8 max-w-3xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-green-400" />
            </div>
            <h3 className="text-2xl font-bold text-white">Join Our Team</h3>
          </div>
          <p className="text-gray-400 mb-6">
            We're looking for passionate individuals to join us in revolutionizing DeFi. If you're interested in contributing to MoonDoge, we'd love to hear from you!
          </p>
          <a
            href="mailto:careers@moondoge.com"
            className="inline-block bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
          >
            Apply Now
          </a>
        </div>
      </div>
    </div>
  );
}
import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Save } from 'lucide-react';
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

interface FormData {
  name: string;
  position: string;
  bio: string;
  image_url: string;
  twitter: string;
  linkedin: string;
  order: number;
}

export default function TeamManager() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    position: '',
    bio: '',
    image_url: '',
    twitter: '',
    linkedin: '',
    order: 0,
  });
  const [submitting, setSubmitting] = useState(false);

  const supabase = createClient(
    import.meta.env.VITE_SUPABASE_URL || '',
    import.meta.env.VITE_SUPABASE_ANON_KEY || ''
  );

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const { data, error } = await supabase
        .from('team_members')
        .select('*')
        .order('order', { ascending: true });

      if (error) throw error;
      setMembers(data || []);
    } catch (error) {
      console.error('Error fetching members:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddClick = () => {
    setFormData({
      name: '',
      position: '',
      bio: '',
      image_url: '',
      twitter: '',
      linkedin: '',
      order: members.length,
    });
    setEditingId(null);
    setShowForm(true);
  };

  const handleEditClick = (member: TeamMember) => {
    setFormData({
      name: member.name,
      position: member.position,
      bio: member.bio,
      image_url: member.image_url || '',
      twitter: member.twitter || '',
      linkedin: member.linkedin || '',
      order: member.order,
    });
    setEditingId(member.id);
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (editingId) {
        const { error } = await supabase
          .from('team_members')
          .update({
            name: formData.name,
            position: formData.position,
            bio: formData.bio,
            image_url: formData.image_url,
            twitter: formData.twitter || null,
            linkedin: formData.linkedin || null,
            order: formData.order,
          })
          .eq('id', editingId);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('team_members')
          .insert([
            {
              name: formData.name,
              position: formData.position,
              bio: formData.bio,
              image_url: formData.image_url,
              twitter: formData.twitter || null,
              linkedin: formData.linkedin || null,
              order: formData.order,
            },
          ]);

        if (error) throw error;
      }

      await fetchMembers();
      setShowForm(false);
      setEditingId(null);
    } catch (error) {
      console.error('Error saving member:', error);
      alert('Failed to save member. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this team member?')) return;

    try {
      const { error } = await supabase
        .from('team_members')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await fetchMembers();
    } catch (error) {
      console.error('Error deleting member:', error);
      alert('Failed to delete member. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 py-20">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Team Management</h1>
            <p className="text-gray-400">Add, edit, or remove team members dynamically</p>
          </div>
          <button
            onClick={handleAddClick}
            className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all transform hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            Add Member
          </button>
        </div>

        {showForm && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center p-6 border-b border-slate-700 sticky top-0 bg-slate-800">
                <h2 className="text-2xl font-bold text-white">
                  {editingId ? 'Edit Member' : 'Add New Member'}
                </h2>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-green-500 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Position *
                    </label>
                    <input
                      type="text"
                      value={formData.position}
                      onChange={(e) =>
                        setFormData({ ...formData, position: e.target.value })
                      }
                      required
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-green-500 transition-colors"
                      placeholder="CTO & Lead Developer"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Bio *
                  </label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) =>
                      setFormData({ ...formData, bio: e.target.value })
                    }
                    required
                    rows={4}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-green-500 transition-colors resize-none"
                    placeholder="Brief bio about the team member..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={formData.image_url}
                    onChange={(e) =>
                      setFormData({ ...formData, image_url: e.target.value })
                    }
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-green-500 transition-colors"
                    placeholder="https://example.com/image.jpg"
                  />
                  {formData.image_url && (
                    <div className="mt-2 rounded-lg overflow-hidden h-32">
                      <img
                        src={formData.image_url}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Twitter Username
                    </label>
                    <input
                      type="text"
                      value={formData.twitter}
                      onChange={(e) =>
                        setFormData({ ...formData, twitter: e.target.value })
                      }
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-green-500 transition-colors"
                      placeholder="johndoe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      LinkedIn Username
                    </label>
                    <input
                      type="text"
                      value={formData.linkedin}
                      onChange={(e) =>
                        setFormData({ ...formData, linkedin: e.target.value })
                      }
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-green-500 transition-colors"
                      placeholder="johndoe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Order (Display Position)
                  </label>
                  <input
                    type="number"
                    value={formData.order}
                    onChange={(e) =>
                      setFormData({ ...formData, order: parseInt(e.target.value) || 0 })
                    }
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-green-500 transition-colors"
                    min="0"
                  />
                </div>

                <div className="flex gap-3 pt-4 border-t border-slate-700">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 disabled:from-gray-500 disabled:to-gray-600 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all"
                  >
                    <Save className="w-4 h-4" />
                    {submitting ? 'Saving...' : 'Save Member'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-400">Loading team members...</p>
          </div>
        ) : (
          <div className="grid gap-4">
            <div className="hidden md:grid grid-cols-5 gap-4 p-4 bg-slate-800/50 rounded-lg font-semibold text-gray-300 border border-slate-700">
              <div>Name</div>
              <div>Position</div>
              <div>Bio</div>
              <div>Social Links</div>
              <div>Actions</div>
            </div>

            {members.map((member) => (
              <div
                key={member.id}
                className="bg-slate-800 border border-slate-700 rounded-lg p-4 hover:border-slate-600 transition-colors"
              >
                <div className="grid md:grid-cols-5 gap-4 items-start">
                  <div className="md:col-span-1">
                    <div className="md:hidden text-xs text-gray-400 mb-1">Name</div>
                    <div className="flex items-center gap-3">
                      {member.image_url && (
                        <img
                          src={member.image_url}
                          alt={member.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      )}
                      <div>
                        <p className="text-white font-semibold">{member.name}</p>
                        <p className="text-xs text-gray-400">ID: {member.id.slice(0, 8)}</p>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-1">
                    <div className="md:hidden text-xs text-gray-400 mb-1">Position</div>
                    <p className="text-white text-sm">{member.position}</p>
                  </div>

                  <div className="md:col-span-1">
                    <div className="md:hidden text-xs text-gray-400 mb-1">Bio</div>
                    <p className="text-gray-400 text-sm line-clamp-2">{member.bio}</p>
                  </div>

                  <div className="md:col-span-1">
                    <div className="md:hidden text-xs text-gray-400 mb-1">Social Links</div>
                    <div className="flex gap-2">
                      {member.twitter && (
                        <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">
                          @{member.twitter}
                        </span>
                      )}
                      {member.linkedin && (
                        <span className="text-xs bg-blue-600/20 text-blue-200 px-2 py-1 rounded">
                          in/{member.linkedin}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-1">
                    <div className="md:hidden text-xs text-gray-400 mb-1">Actions</div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditClick(member)}
                        className="flex-1 md:flex-none bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg flex items-center justify-center gap-1 transition-colors text-sm"
                      >
                        <Edit2 className="w-4 h-4" />
                        <span className="md:hidden">Edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(member.id)}
                        className="flex-1 md:flex-none bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg flex items-center justify-center gap-1 transition-colors text-sm"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span className="md:hidden">Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {members.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-400 mb-4">No team members yet</p>
                <button
                  onClick={handleAddClick}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 mx-auto transition-colors"
                >
                  <Plus className="w-5 h-5" />
                  Add First Member
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import toast from 'react-hot-toast'
import { User, Briefcase, Plus, X, ExternalLink, Trash2 } from 'lucide-react'

interface Props {
  profile: any
  freelancerProfile: any
  freelancerSkills: any[]
  allSkills: any[]
  portfolioItems: any[]
  user: any
}

export default function ProfileEditClient({ profile, freelancerProfile, freelancerSkills, allSkills, portfolioItems: initPortfolio, user }: Props) {
  const supabase = createClient()
  const router = useRouter()

  const [tab, setTab] = useState<'basic' | 'freelancer' | 'portfolio'>('basic')
  const [saving, setSaving] = useState(false)

  // Basic profile state
  const [fullName, setFullName] = useState(profile?.full_name || '')
  const [location, setLocation] = useState(profile?.location || '')
  const [bio, setBio] = useState(profile?.bio || '')
  const [website, setWebsite] = useState(profile?.website || '')
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url || '')

  // Freelancer profile state
  const [headline, setHeadline] = useState(freelancerProfile?.headline || '')
  const [hourlyRate, setHourlyRate] = useState(freelancerProfile?.hourly_rate?.toString() || '')
  const [availability, setAvailability] = useState(freelancerProfile?.availability || 'available')
  const [experienceLevel, setExperienceLevel] = useState(freelancerProfile?.experience_level || 'intermediate')
  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>(
    freelancerSkills.map((s: any) => s.skill_id)
  )

  // Portfolio state
  const [portfolio, setPortfolio] = useState(initPortfolio)
  const [showPortfolioForm, setShowPortfolioForm] = useState(false)
  const [newPortfolio, setNewPortfolio] = useState({ title: '', description: '', url: '', image_url: '' })

  const toggleSkill = (id: string) => {
    setSelectedSkillIds(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    )
  }

  const saveBasic = async () => {
    setSaving(true)
    const { error } = await supabase
      .from('profiles')
      .update({ full_name: fullName, location, bio, website, avatar_url: avatarUrl })
      .eq('id', user.id)
    if (error) toast.error(error.message)
    else toast.success('Profile updated!')
    setSaving(false)
  }

  const saveFreelancer = async () => {
    setSaving(true)
    const upsertData = {
      user_id: user.id,
      headline,
      hourly_rate: parseFloat(hourlyRate) || null,
      availability,
      experience_level: experienceLevel,
    }
    const { error } = await supabase.from('freelancer_profiles').upsert(upsertData, { onConflict: 'user_id' })
    if (error) { toast.error(error.message); setSaving(false); return }

    // Sync skills
    await supabase.from('freelancer_skills').delete().eq('freelancer_id', user.id)
    if (selectedSkillIds.length > 0) {
      await supabase.from('freelancer_skills').insert(
        selectedSkillIds.map(skill_id => ({ freelancer_id: user.id, skill_id }))
      )
    }
    toast.success('Freelancer profile saved!')
    setSaving(false)
  }

  const addPortfolio = async () => {
    if (!newPortfolio.title) return
    const { data, error } = await supabase
      .from('portfolio_items')
      .insert({ ...newPortfolio, freelancer_id: user.id })
      .select()
      .single()
    if (error) { toast.error(error.message); return }
    setPortfolio(prev => [data, ...prev])
    setNewPortfolio({ title: '', description: '', url: '', image_url: '' })
    setShowPortfolioForm(false)
    toast.success('Portfolio item added!')
  }

  const deletePortfolio = async (id: string) => {
    await supabase.from('portfolio_items').delete().eq('id', id)
    setPortfolio(prev => prev.filter((p: any) => p.id !== id))
    toast.success('Item removed')
  }

  const skillsByCategory = allSkills.reduce((acc: any, skill: any) => {
    if (!acc[skill.category]) acc[skill.category] = []
    acc[skill.category].push(skill)
    return acc
  }, {})

  const tabs = [
    { key: 'basic', label: 'Basic Info', icon: User },
    { key: 'freelancer', label: 'Freelancer Profile', icon: Briefcase },
    { key: 'portfolio', label: 'Portfolio', icon: ExternalLink },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Edit Profile</h1>
        <p className="text-gray-600 mb-8">Keep your profile up to date to attract clients and opportunities.</p>

        {/* Tabs */}
        <div className="flex gap-1 bg-white border border-gray-200 rounded-xl p-1 mb-8 w-fit">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                tab === t.key ? 'bg-brand-600 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Basic Info */}
        {tab === 'basic' && (
          <div className="card p-8 space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Basic Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="label">Full Name</label>
                <input className="input" value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Jane Smith" />
              </div>
              <div>
                <label className="label">Location</label>
                <input className="input" value={location} onChange={e => setLocation(e.target.value)} placeholder="London, UK" />
              </div>
              <div className="md:col-span-2">
                <label className="label">Bio</label>
                <textarea
                  className="input min-h-[120px] resize-y"
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                  placeholder="Tell people about yourself..."
                />
              </div>
              <div>
                <label className="label">Website</label>
                <input className="input" value={website} onChange={e => setWebsite(e.target.value)} placeholder="https://yoursite.com" />
              </div>
              <div>
                <label className="label">Avatar URL</label>
                <input className="input" value={avatarUrl} onChange={e => setAvatarUrl(e.target.value)} placeholder="https://..." />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => router.push('/dashboard')} className="btn-secondary">Cancel</button>
              <button onClick={saveBasic} disabled={saving} className="btn-primary">{saving ? 'Saving…' : 'Save Changes'}</button>
            </div>
          </div>
        )}

        {/* Freelancer Profile */}
        {tab === 'freelancer' && (
          <div className="card p-8 space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Freelancer Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="label">Professional Headline</label>
                <input className="input" value={headline} onChange={e => setHeadline(e.target.value)} placeholder="e.g. Full Stack Developer | React & Node.js Expert" />
              </div>
              <div>
                <label className="label">Hourly Rate (£)</label>
                <input className="input" type="number" min="0" value={hourlyRate} onChange={e => setHourlyRate(e.target.value)} placeholder="50" />
              </div>
              <div>
                <label className="label">Availability</label>
                <select className="input" value={availability} onChange={e => setAvailability(e.target.value)}>
                  <option value="available">Available</option>
                  <option value="busy">Busy</option>
                  <option value="not_available">Not Available</option>
                </select>
              </div>
              <div>
                <label className="label">Experience Level</label>
                <select className="input" value={experienceLevel} onChange={e => setExperienceLevel(e.target.value)}>
                  <option value="entry">Entry Level</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="expert">Expert</option>
                </select>
              </div>
            </div>

            <div>
              <label className="label mb-3">Skills ({selectedSkillIds.length} selected)</label>
              <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
                {Object.entries(skillsByCategory).map(([category, skills]: [string, any]) => (
                  <div key={category}>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">{category}</p>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill: any) => (
                        <button
                          key={skill.id}
                          onClick={() => toggleSkill(skill.id)}
                          className={`px-3 py-1 rounded-full text-sm font-medium border transition-all ${
                            selectedSkillIds.includes(skill.id)
                              ? 'bg-brand-600 text-white border-brand-600'
                              : 'bg-white text-gray-700 border-gray-200 hover:border-brand-400'
                          }`}
                        >
                          {skill.name}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => router.push('/dashboard')} className="btn-secondary">Cancel</button>
              <button onClick={saveFreelancer} disabled={saving} className="btn-primary">{saving ? 'Saving…' : 'Save Freelancer Profile'}</button>
            </div>
          </div>
        )}

        {/* Portfolio */}
        {tab === 'portfolio' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Portfolio Items</h2>
              <button onClick={() => setShowPortfolioForm(true)} className="btn-primary flex items-center gap-2">
                <Plus className="w-4 h-4" /> Add Item
              </button>
            </div>

            {showPortfolioForm && (
              <div className="card p-6 border-2 border-brand-200 space-y-4">
                <h3 className="font-semibold text-gray-900">New Portfolio Item</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Title *</label>
                    <input className="input" value={newPortfolio.title} onChange={e => setNewPortfolio(p => ({ ...p, title: e.target.value }))} placeholder="My awesome project" />
                  </div>
                  <div>
                    <label className="label">Project URL</label>
                    <input className="input" value={newPortfolio.url} onChange={e => setNewPortfolio(p => ({ ...p, url: e.target.value }))} placeholder="https://..." />
                  </div>
                  <div>
                    <label className="label">Image URL</label>
                    <input className="input" value={newPortfolio.image_url} onChange={e => setNewPortfolio(p => ({ ...p, image_url: e.target.value }))} placeholder="https://..." />
                  </div>
                  <div>
                    <label className="label">Description</label>
                    <input className="input" value={newPortfolio.description} onChange={e => setNewPortfolio(p => ({ ...p, description: e.target.value }))} placeholder="Brief description..." />
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={addPortfolio} className="btn-primary">Add to Portfolio</button>
                  <button onClick={() => setShowPortfolioForm(false)} className="btn-secondary">Cancel</button>
                </div>
              </div>
            )}

            {portfolio.length === 0 ? (
              <div className="card p-12 text-center">
                <ExternalLink className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No portfolio items yet. Add your first project!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {portfolio.map((item: any) => (
                  <div key={item.id} className="card p-5 flex gap-4">
                    {item.image_url && (
                      <img src={item.image_url} alt={item.title} className="w-20 h-20 rounded-lg object-cover flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-gray-900 truncate">{item.title}</h3>
                        <button onClick={() => deletePortfolio(item.id)} className="text-red-400 hover:text-red-600 flex-shrink-0">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      {item.description && <p className="text-sm text-gray-600 mt-1 line-clamp-2">{item.description}</p>}
                      {item.url && (
                        <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-sm text-brand-600 hover:underline mt-2 inline-flex items-center gap-1">
                          View project <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

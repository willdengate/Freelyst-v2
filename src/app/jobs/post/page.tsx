'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Navbar from '@/components/layout/Navbar'
import { PlusCircle, X, ArrowLeft, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import Link from 'next/link'

const COMMON_SKILLS = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'PHP', 'WordPress',
  'Figma', 'UI/UX Design', 'Logo Design', 'SEO', 'Content Writing', 'Copywriting',
  'Mobile App', 'iOS', 'Android', 'AWS', 'Docker', 'Data Science', 'Machine Learning',
]

export default function PostJobPage() {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const [form, setForm] = useState({
    title: '',
    description: '',
    category_id: '',
    budget_type: 'fixed' as 'fixed' | 'hourly',
    budget_min: '',
    budget_max: '',
    duration: '',
    experience_level: 'intermediate' as 'entry' | 'intermediate' | 'expert',
    location_type: 'remote' as 'remote' | 'onsite' | 'hybrid',
    location: '',
    skills: [] as string[],
    is_featured: false,
  })

  const [categories, setCategories] = useState<{ id: string; name: string; icon: string }[]>([])

  const addSkill = (skill: string) => {
    if (!form.skills.includes(skill) && form.skills.length < 15) {
      setForm(f => ({ ...f, skills: [...f.skills, skill] }))
    }
  }

  const removeSkill = (skill: string) => {
    setForm(f => ({ ...f, skills: f.skills.filter(s => s !== skill) }))
  }

  // Load categories once
  useState(() => {
    supabase.from('job_categories').select('id, name, icon').then(({ data }) => {
      if (data) setCategories(data)
    })
  })

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/auth/login'); return }

      const { data, error } = await supabase.from('jobs').insert({
        client_id: user.id,
        title: form.title,
        description: form.description,
        category_id: form.category_id || null,
        budget_type: form.budget_type,
        budget_min: form.budget_min ? parseFloat(form.budget_min) : null,
        budget_max: form.budget_max ? parseFloat(form.budget_max) : null,
        duration: form.duration || null,
        experience_level: form.experience_level,
        location_type: form.location_type,
        location: form.location || null,
        skills_required: form.skills,
        is_featured: form.is_featured,
        status: 'open',
      }).select().single()

      if (error) throw error
      toast.success('Job posted successfully!')
      router.push(`/jobs/${data.id}`)
    } catch (err: any) {
      toast.error(err.message || 'Failed to post job')
    } finally {
      setLoading(false)
    }
  }

  const steps = ['Details', 'Budget', 'Skills', 'Review']

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="mb-8">
          <Link href="/jobs" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-4 transition-colors">
            <ArrowLeft size={16} /> Back to jobs
          </Link>
          <h1 className="section-title">Post a Job</h1>
          <p className="text-gray-500 mt-1">Find the perfect freelancer for your project</p>
        </div>

        {/* Progress steps */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 transition-colors ${
                i + 1 < step ? 'bg-green-500 text-white' :
                i + 1 === step ? 'bg-brand-600 text-white' :
                'bg-gray-200 text-gray-500'
              }`}>
                {i + 1 < step ? '✓' : i + 1}
              </div>
              <span className={`text-sm hidden sm:block ${i + 1 === step ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>{s}</span>
              {i < steps.length - 1 && <div className={`h-0.5 flex-1 mx-2 ${i + 1 < step ? 'bg-green-500' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <div className="card p-8">
          {/* Step 1: Details */}
          {step === 1 && (
            <div className="space-y-5 animate-fade-in">
              <h2 className="font-semibold text-lg">Project Details</h2>
              <div>
                <label className="label">Job Title *</label>
                <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  className="input" placeholder="e.g. Build a React e-commerce website" required />
              </div>
              <div>
                <label className="label">Category</label>
                <select value={form.category_id} onChange={e => setForm(f => ({ ...f, category_id: e.target.value }))} className="input">
                  <option value="">Select a category</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Project Description *</label>
                <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  className="input min-h-[180px] resize-y"
                  placeholder="Describe your project in detail. Include what you need done, your goals, timeline, and any specific requirements..."
                  required />
                <p className="text-xs text-gray-400 mt-1">{form.description.length} characters</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Experience Level</label>
                  <select value={form.experience_level} onChange={e => setForm(f => ({ ...f, experience_level: e.target.value as any }))} className="input">
                    <option value="entry">Entry Level</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="expert">Expert</option>
                  </select>
                </div>
                <div>
                  <label className="label">Project Duration</label>
                  <select value={form.duration} onChange={e => setForm(f => ({ ...f, duration: e.target.value }))} className="input">
                    <option value="">Not specified</option>
                    <option value="Less than 1 week">Less than 1 week</option>
                    <option value="1-2 weeks">1-2 weeks</option>
                    <option value="1 month">1 month</option>
                    <option value="2-3 months">2-3 months</option>
                    <option value="3-6 months">3-6 months</option>
                    <option value="6+ months">6+ months</option>
                    <option value="Ongoing">Ongoing</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Location Type</label>
                  <select value={form.location_type} onChange={e => setForm(f => ({ ...f, location_type: e.target.value as any }))} className="input">
                    <option value="remote">Remote</option>
                    <option value="onsite">On-site</option>
                    <option value="hybrid">Hybrid</option>
                  </select>
                </div>
                {form.location_type !== 'remote' && (
                  <div>
                    <label className="label">Location</label>
                    <input value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                      className="input" placeholder="e.g. London, UK" />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 2: Budget */}
          {step === 2 && (
            <div className="space-y-5 animate-fade-in">
              <h2 className="font-semibold text-lg">Budget & Pricing</h2>
              <div>
                <label className="label">Budget Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {[{ value: 'fixed', label: 'Fixed Price', desc: 'One-time payment for the project' },
                    { value: 'hourly', label: 'Hourly Rate', desc: 'Pay by the hour as work progresses' }].map(({ value, label, desc }) => (
                    <button key={value} type="button"
                      onClick={() => setForm(f => ({ ...f, budget_type: value as any }))}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        form.budget_type === value ? 'border-brand-500 bg-brand-50' : 'border-gray-200 hover:border-gray-300'
                      }`}>
                      <p className="font-semibold text-sm text-gray-900">{label}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Minimum Budget (£)</label>
                  <input type="number" min="1" step="1"
                    value={form.budget_min} onChange={e => setForm(f => ({ ...f, budget_min: e.target.value }))}
                    className="input" placeholder="e.g. 500" />
                </div>
                <div>
                  <label className="label">Maximum Budget (£)</label>
                  <input type="number" min="1" step="1"
                    value={form.budget_max} onChange={e => setForm(f => ({ ...f, budget_max: e.target.value }))}
                    className="input" placeholder="e.g. 2000" />
                </div>
              </div>
              <p className="text-xs text-gray-400">Setting a budget range helps attract relevant proposals. You can negotiate with freelancers.</p>
            </div>
          )}

          {/* Step 3: Skills */}
          {step === 3 && (
            <div className="space-y-5 animate-fade-in">
              <h2 className="font-semibold text-lg">Required Skills</h2>
              <div>
                <label className="label">Skills needed for this project</label>
                <div className="flex flex-wrap gap-2 mb-4">
                  {COMMON_SKILLS.map(skill => (
                    <button key={skill} type="button"
                      onClick={() => form.skills.includes(skill) ? removeSkill(skill) : addSkill(skill)}
                      className={`badge py-1.5 px-3 cursor-pointer transition-all ${
                        form.skills.includes(skill)
                          ? 'bg-brand-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}>
                      {skill}
                    </button>
                  ))}
                </div>
              </div>
              {form.skills.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Selected ({form.skills.length}/15):</p>
                  <div className="flex flex-wrap gap-2">
                    {form.skills.map(skill => (
                      <span key={skill} className="badge bg-brand-50 text-brand-700 py-1.5 px-3 gap-2">
                        {skill}
                        <button onClick={() => removeSkill(skill)} className="hover:text-red-500 transition-colors">
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="space-y-5 animate-fade-in">
              <h2 className="font-semibold text-lg">Review & Post</h2>
              <div className="bg-gray-50 rounded-xl p-5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Title</span>
                  <span className="font-medium text-gray-900">{form.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Budget Type</span>
                  <span className="font-medium capitalize">{form.budget_type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Budget Range</span>
                  <span className="font-medium">
                    {form.budget_min && `£${form.budget_min}`}
                    {form.budget_min && form.budget_max && ' – '}
                    {form.budget_max && `£${form.budget_max}`}
                    {!form.budget_min && !form.budget_max && 'Not specified'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Experience</span>
                  <span className="font-medium capitalize">{form.experience_level}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Location</span>
                  <span className="font-medium capitalize">{form.location_type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Skills</span>
                  <span className="font-medium">{form.skills.length} selected</span>
                </div>
              </div>
              <p className="text-sm text-gray-500">
                Your job will be visible to all freelancers on Freelyst. You'll receive proposals once it's live.
              </p>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
            <button
              onClick={() => step > 1 && setStep(s => s - 1)}
              className={cn('btn-secondary gap-2', step === 1 && 'invisible')}
            >
              <ArrowLeft size={16} /> Back
            </button>
            {step < 4 ? (
              <button
                onClick={() => {
                  if (step === 1 && (!form.title || !form.description)) {
                    toast.error('Please fill in the required fields')
                    return
                  }
                  setStep(s => s + 1)
                }}
                className="btn-primary gap-2"
              >
                Continue <ArrowRight size={16} />
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={loading} className="btn-primary gap-2">
                {loading ? 'Posting...' : <>Post Job <PlusCircle size={16} /></>}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

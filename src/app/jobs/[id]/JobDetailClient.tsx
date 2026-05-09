'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { MapPin, Clock, Users, Bookmark, Share2, Star, CheckCircle, DollarSign, Calendar, BarChart2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { formatBudget, timeAgo, formatDate, getAvatarUrl, cn, EXPERIENCE_LABELS } from '@/lib/utils'
import type { Job } from '@/types'
import toast from 'react-hot-toast'

interface Props {
  job: Job
  currentUserId: string | null
  isSaved: boolean
  hasProposed: boolean
}

export default function JobDetailClient({ job, currentUserId, isSaved: initialSaved, hasProposed }: Props) {
  const [saved, setSaved] = useState(initialSaved)
  const [showProposalForm, setShowProposalForm] = useState(false)
  const [proposal, setProposal] = useState({ cover_letter: '', bid_amount: '', delivery_time: '' })
  const [submitting, setSubmitting] = useState(false)
  const router = useRouter()
  const supabase = createClient()
  const client = job.profiles
  const isOwner = currentUserId === job.client_id

  const handleSave = async () => {
    if (!currentUserId) { router.push('/auth/login'); return }
    if (saved) {
      await supabase.from('saved_jobs').delete().eq('user_id', currentUserId).eq('job_id', job.id)
      setSaved(false)
      toast.success('Removed from saved')
    } else {
      await supabase.from('saved_jobs').insert({ user_id: currentUserId, job_id: job.id })
      setSaved(true)
      toast.success('Job saved')
    }
  }

  const handleProposal = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentUserId) { router.push('/auth/login'); return }
    setSubmitting(true)
    try {
      const { error } = await supabase.from('proposals').insert({
        job_id: job.id,
        freelancer_id: currentUserId,
        cover_letter: proposal.cover_letter,
        bid_amount: parseFloat(proposal.bid_amount),
        delivery_time: proposal.delivery_time,
      })
      if (error) throw error
      toast.success('Proposal submitted!')
      setShowProposalForm(false)
      router.refresh()
    } catch (err: any) {
      toast.error(err.message || 'Failed to submit proposal')
    } finally {
      setSubmitting(false)
    }
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    toast.success('Link copied to clipboard')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Job header */}
          <div className="card p-7">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex-1">
                {job.job_categories && (
                  <span className="badge bg-brand-50 text-brand-700 mb-3">
                    {job.job_categories.icon} {job.job_categories.name}
                  </span>
                )}
                <h1 className="font-display font-bold text-2xl text-gray-900 mb-2">{job.title}</h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1"><Clock size={14} /> Posted {timeAgo(job.created_at)}</span>
                  <span className="flex items-center gap-1"><Users size={14} /> {job.proposal_count} proposals</span>
                  <span className="flex items-center gap-1"><MapPin size={14} /> {job.location_type}</span>
                  <span className={cn('badge', job.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600')}>
                    {job.status}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={handleSave} className={cn('p-2 rounded-xl border transition-colors', saved ? 'bg-brand-50 border-brand-200 text-brand-600' : 'border-gray-200 text-gray-400 hover:border-gray-300')}>
                  <Bookmark size={18} fill={saved ? 'currentColor' : 'none'} />
                </button>
                <button onClick={handleShare} className="p-2 rounded-xl border border-gray-200 text-gray-400 hover:border-gray-300 transition-colors">
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="prose prose-sm max-w-none text-gray-600">
              <h3 className="font-semibold text-gray-900 mb-2">Project Description</h3>
              <div className="whitespace-pre-wrap leading-relaxed">{job.description}</div>
            </div>

            {/* Skills */}
            {job.skills_required && job.skills_required.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold text-gray-900 mb-3">Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {job.skills_required.map(skill => (
                    <span key={skill} className="badge bg-gray-100 text-gray-700 py-1.5 px-3">{skill}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Proposal form */}
          {!isOwner && job.status === 'open' && (
            <div className="card p-7">
              <h2 className="font-semibold text-lg text-gray-900 mb-4">Submit a Proposal</h2>
              {hasProposed ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3 text-green-700">
                  <CheckCircle size={20} />
                  <div>
                    <p className="font-medium">Proposal submitted!</p>
                    <p className="text-sm text-green-600">You've already applied for this job. Check your dashboard for updates.</p>
                  </div>
                </div>
              ) : !currentUserId ? (
                <div className="text-center py-4">
                  <p className="text-gray-500 mb-4">Sign in to submit a proposal</p>
                  <Link href={`/auth/login?redirect=/jobs/${job.id}`} className="btn-primary">Sign In to Apply</Link>
                </div>
              ) : (
                <>
                  {!showProposalForm ? (
                    <button onClick={() => setShowProposalForm(true)} className="btn-primary w-full justify-center py-3">
                      Submit a Proposal
                    </button>
                  ) : (
                    <form onSubmit={handleProposal} className="space-y-4">
                      <div>
                        <label className="label">Cover Letter *</label>
                        <textarea
                          value={proposal.cover_letter}
                          onChange={e => setProposal(p => ({ ...p, cover_letter: e.target.value }))}
                          className="input min-h-[150px] resize-y"
                          placeholder="Introduce yourself, explain your relevant experience, and why you're the best fit for this project..."
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="label">Your Bid (£) *</label>
                          <input
                            type="number" min="1" step="0.01"
                            value={proposal.bid_amount}
                            onChange={e => setProposal(p => ({ ...p, bid_amount: e.target.value }))}
                            className="input" placeholder="Enter amount"
                            required
                          />
                        </div>
                        <div>
                          <label className="label">Delivery Time *</label>
                          <select value={proposal.delivery_time} onChange={e => setProposal(p => ({ ...p, delivery_time: e.target.value }))} className="input" required>
                            <option value="">Select duration</option>
                            <option value="1-3 days">1-3 days</option>
                            <option value="1 week">1 week</option>
                            <option value="2 weeks">2 weeks</option>
                            <option value="1 month">1 month</option>
                            <option value="2-3 months">2-3 months</option>
                            <option value="3+ months">3+ months</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <button type="submit" disabled={submitting} className="btn-primary flex-1 justify-center py-3">
                          {submitting ? 'Submitting...' : 'Submit Proposal'}
                        </button>
                        <button type="button" onClick={() => setShowProposalForm(false)} className="btn-secondary">Cancel</button>
                      </div>
                    </form>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Budget & details */}
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Job Details</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
                  <DollarSign size={18} className="text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Budget</p>
                  <p className="font-semibold text-gray-900">{formatBudget(job.budget_min, job.budget_max, job.budget_type)}</p>
                  <p className="text-xs text-gray-400">{job.budget_type === 'hourly' ? 'Per hour' : 'Fixed price'}</p>
                </div>
              </div>
              {job.duration && (
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                    <Calendar size={18} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Duration</p>
                    <p className="font-semibold text-gray-900">{job.duration}</p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center shrink-0">
                  <BarChart2 size={18} className="text-purple-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Experience Level</p>
                  <p className="font-semibold text-gray-900">{EXPERIENCE_LABELS[job.experience_level]}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-orange-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Location</p>
                  <p className="font-semibold text-gray-900 capitalize">{job.location_type}</p>
                  {job.location && <p className="text-xs text-gray-400">{job.location}</p>}
                </div>
              </div>
            </div>
          </div>

          {/* Client info */}
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-4">About the Client</h3>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src={client?.avatar_url || getAvatarUrl(client?.full_name || null, job.client_id)}
                alt={client?.full_name || 'Client'}
                width={48} height={48}
                className="rounded-xl object-cover"
              />
              <div>
                <p className="font-semibold text-gray-900">{client?.full_name || 'Anonymous'}</p>
                {client?.location && (
                  <p className="text-xs text-gray-400 flex items-center gap-1">
                    <MapPin size={11} /> {client.location}
                  </p>
                )}
              </div>
            </div>
            {client?.bio && <p className="text-sm text-gray-500 mb-4 leading-relaxed">{client.bio}</p>}
            <div className="text-xs text-gray-400 flex items-center gap-1">
              <Calendar size={11} /> Member since {formatDate(client?.member_since || job.created_at)}
            </div>
            {currentUserId && currentUserId !== job.client_id && (
              <Link href={`/messages?user=${job.client_id}`} className="btn-secondary w-full justify-center mt-4 text-sm">
                Contact Client
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

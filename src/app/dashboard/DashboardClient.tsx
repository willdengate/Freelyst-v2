'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Briefcase, FileText, Star, Bell, Bookmark, PlusCircle, ArrowRight, Clock, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react'
import { cn, formatBudget, timeAgo, formatCurrency, getAvatarUrl, STATUS_COLORS } from '@/lib/utils'
import type { Profile, FreelancerProfile, Proposal, Contract, Notification } from '@/types'

interface Props {
  profile: Profile
  freelancerProfile: FreelancerProfile | null
  myJobs: any[]
  myProposals: Proposal[]
  contracts: Contract[]
  notifications: Notification[]
  savedJobs: any[]
}

export default function DashboardClient({ profile, freelancerProfile, myJobs, myProposals, contracts, notifications, savedJobs }: Props) {
  const [activeTab, setActiveTab] = useState<'overview' | 'jobs' | 'proposals' | 'contracts' | 'saved'>('overview')

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'jobs', label: 'My Jobs', icon: Briefcase, count: myJobs.length },
    { id: 'proposals', label: 'Proposals', icon: FileText, count: myProposals.length },
    { id: 'contracts', label: 'Contracts', icon: CheckCircle, count: contracts.length },
    { id: 'saved', label: 'Saved', icon: Bookmark, count: savedJobs.length },
  ]

  const stats = [
    { label: 'Active Jobs', value: myJobs.filter(j => j.status === 'open').length, icon: Briefcase, color: 'bg-blue-50 text-blue-600' },
    { label: 'Proposals Sent', value: myProposals.length, icon: FileText, color: 'bg-purple-50 text-purple-600' },
    { label: 'Active Contracts', value: contracts.filter(c => c.status === 'active').length, icon: CheckCircle, color: 'bg-green-50 text-green-600' },
    { label: 'Earnings', value: freelancerProfile ? formatCurrency(freelancerProfile.total_earned) : '£0', icon: TrendingUp, color: 'bg-amber-50 text-amber-600' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Welcome banner */}
      <div className="card p-7 mb-8 bg-gradient-to-r from-brand-600 to-brand-700 text-white border-0">
        <div className="flex items-center gap-4">
          <Image
            src={profile.avatar_url || getAvatarUrl(profile.full_name, profile.id)}
            alt={profile.full_name || 'User'}
            width={60} height={60}
            className="rounded-2xl border-2 border-white/20"
          />
          <div>
            <h1 className="font-display font-bold text-xl">
              Welcome back, {profile.full_name?.split(' ')[0] || 'there'}! 👋
            </h1>
            <p className="text-blue-100 text-sm mt-0.5">
              Here's what's happening with your account
            </p>
          </div>
          <div className="ml-auto hidden md:flex gap-3">
            <Link href="/jobs/post" className="bg-white text-brand-700 hover:bg-blue-50 font-semibold px-4 py-2 rounded-xl text-sm transition-colors flex items-center gap-2">
              <PlusCircle size={16} /> Post a Job
            </Link>
            <Link href="/jobs" className="border border-white/30 hover:bg-white/10 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors flex items-center gap-2">
              Browse Jobs <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card p-5">
            <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-3', color)}>
              <Icon size={20} />
            </div>
            <p className="font-bold text-2xl text-gray-900">{value}</p>
            <p className="text-sm text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-1 mb-6 bg-gray-100 p-1 rounded-2xl">
        {tabs.map(({ id, label, icon: Icon, count }) => (
          <button key={id}
            onClick={() => setActiveTab(id as any)}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap flex-1 justify-center',
              activeTab === id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            )}>
            <Icon size={15} />
            {label}
            {count !== undefined && count > 0 && (
              <span className={cn('text-xs px-1.5 py-0.5 rounded-full font-semibold',
                activeTab === id ? 'bg-brand-100 text-brand-700' : 'bg-gray-200 text-gray-600')}>
                {count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="animate-fade-in">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Notifications */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900">Recent Notifications</h2>
                <Link href="/dashboard/notifications" className="text-xs text-brand-600 hover:text-brand-700">View all</Link>
              </div>
              {notifications.length === 0 ? (
                <p className="text-sm text-gray-400 py-4 text-center">No new notifications</p>
              ) : (
                <div className="space-y-3">
                  {notifications.map(n => (
                    <div key={n.id} className={cn('flex items-start gap-3 p-3 rounded-xl', !n.is_read && 'bg-brand-50')}>
                      <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
                        n.type === 'proposal' ? 'bg-purple-100' :
                        n.type === 'message' ? 'bg-blue-100' :
                        n.type === 'contract' ? 'bg-green-100' : 'bg-gray-100')}>
                        {n.type === 'proposal' ? <FileText size={14} className="text-purple-600" /> :
                         n.type === 'message' ? <Bell size={14} className="text-blue-600" /> :
                         <Bell size={14} className="text-gray-600" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{n.title}</p>
                        <p className="text-xs text-gray-500 truncate">{n.message}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{timeAgo(n.created_at)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent proposals */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900">Recent Proposals</h2>
                <button onClick={() => setActiveTab('proposals')} className="text-xs text-brand-600 hover:text-brand-700">View all</button>
              </div>
              {myProposals.length === 0 ? (
                <div className="text-center py-4">
                  <p className="text-sm text-gray-400 mb-3">No proposals yet</p>
                  <Link href="/jobs" className="btn-primary text-xs py-2">Browse Jobs</Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {myProposals.slice(0, 4).map(p => {
                    const job = p.jobs as any
                    return (
                      <div key={p.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{job?.title}</p>
                          <p className="text-xs text-gray-400">{timeAgo(p.created_at)}</p>
                        </div>
                        <span className={cn('badge text-xs', STATUS_COLORS[p.status])}>
                          {p.status}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'jobs' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">My Posted Jobs</h2>
              <Link href="/jobs/post" className="btn-primary text-sm gap-2">
                <PlusCircle size={15} /> Post New Job
              </Link>
            </div>
            {myJobs.length === 0 ? (
              <div className="card p-12 text-center">
                <Briefcase size={40} className="text-gray-200 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">No jobs posted yet</h3>
                <p className="text-gray-500 text-sm mb-4">Post your first job and start receiving proposals</p>
                <Link href="/jobs/post" className="btn-primary">Post a Job</Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {myJobs.map(job => (
                  <div key={job.id} className="card p-5 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <Link href={`/jobs/${job.id}`} className="font-semibold text-gray-900 hover:text-brand-600 transition-colors line-clamp-2">
                        {job.title}
                      </Link>
                      <span className={cn('badge ml-2 shrink-0', STATUS_COLORS[job.status])}>{job.status}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1"><Clock size={13} /> {timeAgo(job.created_at)}</span>
                      <span className="flex items-center gap-1"><FileText size={13} /> {job.proposal_count || 0} proposals</span>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Link href={`/jobs/${job.id}`} className="btn-secondary text-xs py-1.5 flex-1 justify-center">View</Link>
                      <Link href={`/jobs/${job.id}/proposals`} className="btn-primary text-xs py-1.5 flex-1 justify-center">Proposals</Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'proposals' && (
          <div>
            <h2 className="font-semibold text-gray-900 mb-4">My Proposals</h2>
            {myProposals.length === 0 ? (
              <div className="card p-12 text-center">
                <FileText size={40} className="text-gray-200 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">No proposals sent</h3>
                <p className="text-gray-500 text-sm mb-4">Browse available jobs and submit your first proposal</p>
                <Link href="/jobs" className="btn-primary">Browse Jobs</Link>
              </div>
            ) : (
              <div className="space-y-4">
                {myProposals.map(p => {
                  const job = p.jobs as any
                  return (
                    <div key={p.id} className="card p-5">
                      <div className="flex items-start gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Link href={`/jobs/${p.job_id}`} className="font-semibold text-gray-900 hover:text-brand-600">
                              {job?.title || 'Job'}
                            </Link>
                            <span className={cn('badge text-xs', STATUS_COLORS[p.status])}>{p.status}</span>
                          </div>
                          <p className="text-sm text-gray-500 line-clamp-2">{p.cover_letter}</p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                            <span>Bid: <strong className="text-gray-700">£{p.bid_amount}</strong></span>
                            <span>Delivery: {p.delivery_time}</span>
                            <span>{timeAgo(p.created_at)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'contracts' && (
          <div>
            <h2 className="font-semibold text-gray-900 mb-4">Contracts</h2>
            {contracts.length === 0 ? (
              <div className="card p-12 text-center">
                <CheckCircle size={40} className="text-gray-200 mx-auto mb-4" />
                <p className="text-gray-500">No contracts yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {contracts.map(c => {
                  const client = c.client as any
                  const freelancer = c.freelancer as any
                  const job = c.jobs as any
                  return (
                    <div key={c.id} className="card p-5">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{c.title}</h3>
                        <span className={cn('badge', STATUS_COLORS[c.status])}>{c.status}</span>
                      </div>
                      <p className="text-sm text-gray-500 mb-3">{job?.title}</p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Amount: <strong className="text-gray-900">{formatCurrency(c.amount)}</strong></span>
                        <span className="text-gray-400">{timeAgo(c.created_at)}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'saved' && (
          <div>
            <h2 className="font-semibold text-gray-900 mb-4">Saved Jobs</h2>
            {savedJobs.length === 0 ? (
              <div className="card p-12 text-center">
                <Bookmark size={40} className="text-gray-200 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">No saved jobs</h3>
                <p className="text-gray-500 text-sm mb-4">Bookmark jobs to apply later</p>
                <Link href="/jobs" className="btn-primary">Browse Jobs</Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedJobs.map(s => {
                  const job = s.jobs
                  if (!job) return null
                  return (
                    <div key={s.job_id} className="card p-5">
                      <div className="flex items-start justify-between mb-2">
                        <Link href={`/jobs/${job.id}`} className="font-semibold text-gray-900 hover:text-brand-600 transition-colors">
                          {job.title}
                        </Link>
                        <span className={cn('badge ml-2 shrink-0', STATUS_COLORS[job.status])}>{job.status}</span>
                      </div>
                      <p className="text-sm text-gray-500 mb-3">{formatBudget(job.budget_min, job.budget_max, job.budget_type)}</p>
                      <Link href={`/jobs/${job.id}`} className="btn-primary text-xs py-2 w-full justify-center">View & Apply</Link>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

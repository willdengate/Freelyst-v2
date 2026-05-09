import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import Link from 'next/link'
import { formatCurrency, timeAgo, getAvatarUrl } from '@/lib/utils'
import { ArrowLeft, Star, Clock, MessageSquare, CheckCircle, XCircle } from 'lucide-react'

interface Props {
  params: { id: string }
}

export default async function JobProposalsPage({ params }: Props) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: job } = await supabase
    .from('jobs')
    .select('*, profiles(full_name)')
    .eq('id', params.id)
    .single()

  if (!job) notFound()
  if (job.client_id !== user.id) redirect('/dashboard')

  const { data: proposals } = await supabase
    .from('proposals')
    .select(`
      *,
      freelancer:profiles!proposals_freelancer_id_fkey(id, full_name, avatar_url, location),
      freelancer_profile:freelancer_profiles!proposals_freelancer_id_fkey(headline, hourly_rate, rating, total_reviews, experience_level)
    `)
    .eq('job_id', params.id)
    .order('created_at', { ascending: false })

  const updateStatus = async (proposalId: string, status: string) => {
    'use server'
    const sb = createClient()
    await sb.from('proposals').update({ status }).eq('id', proposalId)
  }

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    accepted: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
    withdrawn: 'bg-gray-100 text-gray-600',
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Proposals</h1>
          <p className="text-gray-600 mt-1">
            <span className="font-medium">{job.title}</span> · {proposals?.length ?? 0} proposal{proposals?.length !== 1 ? 's' : ''}
          </p>
        </div>

        {!proposals || proposals.length === 0 ? (
          <div className="card p-16 text-center">
            <MessageSquare className="w-14 h-14 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No proposals yet</h3>
            <p className="text-gray-500">Check back soon — freelancers may still be reviewing your job post.</p>
          </div>
        ) : (
          <div className="space-y-5">
            {proposals.map((proposal: any) => (
              <div key={proposal.id} className="card p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Freelancer info */}
                  <div className="flex items-start gap-4 flex-1">
                    <Link href={`/freelancers/${proposal.freelancer.id}`}>
                      <img
                        src={getAvatarUrl(proposal.freelancer.avatar_url, proposal.freelancer.full_name)}
                        alt={proposal.freelancer.full_name}
                        className="w-14 h-14 rounded-full object-cover"
                      />
                    </Link>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 flex-wrap">
                        <Link href={`/freelancers/${proposal.freelancer.id}`} className="font-semibold text-gray-900 hover:text-brand-600">
                          {proposal.freelancer.full_name}
                        </Link>
                        <span className={`badge ${statusColors[proposal.status] || 'bg-gray-100 text-gray-600'}`}>
                          {proposal.status}
                        </span>
                      </div>
                      {proposal.freelancer_profile?.headline && (
                        <p className="text-sm text-gray-600 mt-0.5">{proposal.freelancer_profile.headline}</p>
                      )}
                      {proposal.freelancer.location && (
                        <p className="text-xs text-gray-400 mt-0.5">{proposal.freelancer.location}</p>
                      )}
                      {proposal.freelancer_profile?.rating > 0 && (
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                          <span className="text-sm font-medium">{proposal.freelancer_profile.rating.toFixed(1)}</span>
                          <span className="text-xs text-gray-400">({proposal.freelancer_profile.total_reviews})</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bid details */}
                  <div className="flex flex-col gap-2 md:items-end md:text-right min-w-[160px]">
                    <div className="text-2xl font-bold text-gray-900">{formatCurrency(proposal.bid_amount)}</div>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Clock className="w-3.5 h-3.5" />
                      {proposal.delivery_time} days delivery
                    </div>
                    <div className="text-xs text-gray-400">{timeAgo(proposal.created_at)}</div>
                  </div>
                </div>

                {/* Cover letter */}
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-700 whitespace-pre-line line-clamp-4">{proposal.cover_letter}</p>
                </div>

                {/* Actions */}
                {proposal.status === 'pending' && (
                  <div className="flex gap-3 mt-4">
                    <Link href={`/messages?user=${proposal.freelancer.id}`} className="btn-secondary flex items-center gap-2 text-sm">
                      <MessageSquare className="w-4 h-4" /> Message
                    </Link>
                    <form action={async () => { 'use server'; await updateStatus(proposal.id, 'accepted') }}>
                      <button type="submit" className="btn-primary flex items-center gap-2 text-sm bg-green-600 hover:bg-green-700">
                        <CheckCircle className="w-4 h-4" /> Accept
                      </button>
                    </form>
                    <form action={async () => { 'use server'; await updateStatus(proposal.id, 'rejected') }}>
                      <button type="submit" className="btn-secondary flex items-center gap-2 text-sm text-red-600 border-red-200 hover:bg-red-50">
                        <XCircle className="w-4 h-4" /> Decline
                      </button>
                    </form>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

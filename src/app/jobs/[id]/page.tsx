import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import JobDetailClient from './JobDetailClient'

export default async function JobDetailPage({ params }: { params: { id: string } }) {
  const supabase = createClient()

  const { data: job } = await supabase
    .from('jobs')
    .select('*, profiles(*), job_categories(*)')
    .eq('id', params.id)
    .single()

  if (!job) notFound()

  // Increment views
  await supabase.from('jobs').update({ views: (job.views || 0) + 1 }).eq('id', params.id)

  const { data: { user } } = await supabase.auth.getUser()

  let isSaved = false
  let hasProposed = false
  if (user) {
    const { data: saved } = await supabase.from('saved_jobs').select('user_id').eq('user_id', user.id).eq('job_id', params.id).single()
    const { data: proposal } = await supabase.from('proposals').select('id').eq('job_id', params.id).eq('freelancer_id', user.id).single()
    isSaved = !!saved
    hasProposed = !!proposal
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <JobDetailClient job={job} currentUserId={user?.id || null} isSaved={isSaved} hasProposed={hasProposed} />
      <Footer />
    </div>
  )
}

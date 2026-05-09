import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import DashboardClient from './DashboardClient'

export default async function DashboardPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login?redirect=/dashboard')

  const [
    { data: profile },
    { data: freelancerProfile },
    { data: myJobs },
    { data: myProposals },
    { data: contracts },
    { data: notifications },
    { data: savedJobs },
  ] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('freelancer_profiles').select('*').eq('user_id', user.id).single(),
    supabase.from('jobs').select('*, proposals(count)').eq('client_id', user.id).order('created_at', { ascending: false }).limit(10),
    supabase.from('proposals').select('*, jobs(title, budget_min, budget_max, budget_type, status), profiles(full_name, avatar_url)').eq('freelancer_id', user.id).order('created_at', { ascending: false }).limit(10),
    supabase.from('contracts').select('*, client:client_id(full_name), freelancer:freelancer_id(full_name), jobs(title)').or(`client_id.eq.${user.id},freelancer_id.eq.${user.id}`).order('created_at', { ascending: false }).limit(5),
    supabase.from('notifications').select('*').eq('user_id', user.id).eq('is_read', false).order('created_at', { ascending: false }).limit(5),
    supabase.from('saved_jobs').select('*, jobs(*, profiles(*), job_categories(*))').eq('user_id', user.id).order('created_at', { ascending: false }).limit(6),
  ])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <DashboardClient
        profile={profile!}
        freelancerProfile={freelancerProfile}
        myJobs={myJobs || []}
        myProposals={myProposals || []}
        contracts={contracts || []}
        notifications={notifications || []}
        savedJobs={savedJobs || []}
      />
      <Footer />
    </div>
  )
}

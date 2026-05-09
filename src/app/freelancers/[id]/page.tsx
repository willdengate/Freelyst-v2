import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FreelancerProfileClient from './FreelancerProfileClient'

export default async function FreelancerProfilePage({ params }: { params: { id: string } }) {
  const supabase = createClient()

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', params.id)
    .single()

  if (!profile) notFound()

  const { data: freelancerProfile } = await supabase
    .from('freelancer_profiles')
    .select('*, freelancer_skills(*, skills(*))')
    .eq('user_id', params.id)
    .single()

  const { data: portfolio } = await supabase
    .from('portfolio_items')
    .select('*')
    .eq('freelancer_id', freelancerProfile?.id || '')
    .order('created_at', { ascending: false })

  const { data: reviews } = await supabase
    .from('reviews')
    .select('*, reviewer:reviewer_id(full_name, avatar_url)')
    .eq('reviewee_id', params.id)
    .eq('review_type', 'client_to_freelancer')
    .order('created_at', { ascending: false })
    .limit(10)

  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <FreelancerProfileClient
        profile={profile}
        freelancerProfile={freelancerProfile}
        portfolio={portfolio || []}
        reviews={reviews || []}
        currentUserId={user?.id || null}
      />
      <Footer />
    </div>
  )
}

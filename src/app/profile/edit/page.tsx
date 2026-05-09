import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import ProfileEditClient from './ProfileEditClient'

export default async function ProfileEditPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login?redirect=/profile/edit')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const { data: freelancerProfile } = await supabase
    .from('freelancer_profiles')
    .select('*')
    .eq('user_id', user.id)
    .single()

  const { data: freelancerSkills } = await supabase
    .from('freelancer_skills')
    .select('skill_id, skills(name)')
    .eq('freelancer_id', user.id)

  const { data: allSkills } = await supabase
    .from('skills')
    .select('id, name, category')
    .order('name')

  const { data: portfolioItems } = await supabase
    .from('portfolio_items')
    .select('*')
    .eq('freelancer_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <ProfileEditClient
      profile={profile}
      freelancerProfile={freelancerProfile}
      freelancerSkills={freelancerSkills || []}
      allSkills={allSkills || []}
      portfolioItems={portfolioItems || []}
      user={user}
    />
  )
}

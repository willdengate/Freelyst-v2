import { createClient } from '@/lib/supabase/server'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FreelancersClient from './FreelancersClient'
import type { FreelancerProfile } from '@/types'

interface Props {
  searchParams: { q?: string; skill?: string; availability?: string; level?: string; min_rate?: string; max_rate?: string; page?: string }
}

export default async function FreelancersPage({ searchParams }: Props) {
  const supabase = createClient()
  const page = parseInt(searchParams.page || '1')
  const perPage = 12
  const offset = (page - 1) * perPage

  let query = supabase
    .from('freelancer_profiles')
    .select('*, profiles(*), freelancer_skills(*, skills(*))', { count: 'exact' })
    .order('rating', { ascending: false })
    .range(offset, offset + perPage - 1)

  if (searchParams.availability) query = query.eq('availability', searchParams.availability)
  if (searchParams.level) query = query.eq('experience_level', searchParams.level)
  if (searchParams.min_rate) query = query.gte('hourly_rate', parseFloat(searchParams.min_rate))
  if (searchParams.max_rate) query = query.lte('hourly_rate', parseFloat(searchParams.max_rate))

  const { data: freelancers, count } = await query

  const { data: skills } = await supabase
    .from('skills')
    .select('name, category')
    .order('name')

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <FreelancersClient
        initialFreelancers={(freelancers as FreelancerProfile[]) || []}
        skills={skills?.map(s => s.name) || []}
        totalCount={count || 0}
        page={page}
        perPage={perPage}
        searchParams={searchParams}
      />
      <Footer />
    </div>
  )
}

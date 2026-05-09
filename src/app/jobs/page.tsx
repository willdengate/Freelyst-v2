import { createClient } from '@/lib/supabase/server'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import JobsClient from './JobsClient'
import type { Job, JobCategory } from '@/types'

interface Props {
  searchParams: { q?: string; category?: string; budget?: string; type?: string; level?: string; location?: string; page?: string }
}

export default async function JobsPage({ searchParams }: Props) {
  const supabase = createClient()
  const page = parseInt(searchParams.page || '1')
  const perPage = 12
  const offset = (page - 1) * perPage

  let query = supabase
    .from('jobs')
    .select('*, profiles(*), job_categories(*)', { count: 'exact' })
    .eq('status', 'open')
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false })
    .range(offset, offset + perPage - 1)

  if (searchParams.q) {
    query = query.ilike('title', `%${searchParams.q}%`)
  }
  if (searchParams.category) {
    query = query.eq('category_id', searchParams.category)
  }
  if (searchParams.type) {
    query = query.eq('budget_type', searchParams.type)
  }
  if (searchParams.level) {
    query = query.eq('experience_level', searchParams.level)
  }
  if (searchParams.location) {
    query = query.eq('location_type', searchParams.location)
  }
  if (searchParams.budget) {
    const [min, max] = searchParams.budget.split('-').map(Number)
    if (min) query = query.gte('budget_max', min)
    if (max) query = query.lte('budget_min', max)
  }

  const { data: jobs, count } = await query
  const { data: categories } = await supabase.from('job_categories').select('*').order('name')

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <JobsClient
        initialJobs={(jobs as Job[]) || []}
        categories={(categories as JobCategory[]) || []}
        totalCount={count || 0}
        page={page}
        perPage={perPage}
        searchParams={searchParams}
      />
      <Footer />
    </div>
  )
}

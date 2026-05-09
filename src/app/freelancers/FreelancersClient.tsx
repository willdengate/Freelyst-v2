'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from 'lucide-react'
import FreelancerCard from '@/components/freelancers/FreelancerCard'
import type { FreelancerProfile } from '@/types'
import { cn } from '@/lib/utils'

interface Props {
  initialFreelancers: FreelancerProfile[]
  skills: string[]
  totalCount: number
  page: number
  perPage: number
  searchParams: Record<string, string | undefined>
}

export default function FreelancersClient({ initialFreelancers, skills, totalCount, page, perPage, searchParams }: Props) {
  const router = useRouter()
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    q: searchParams.q || '',
    availability: searchParams.availability || '',
    level: searchParams.level || '',
    min_rate: searchParams.min_rate || '',
    max_rate: searchParams.max_rate || '',
  })

  const totalPages = Math.ceil(totalCount / perPage)
  const hasFilters = Object.values(filters).some(v => v)

  const applyFilters = (newFilters = filters) => {
    const params = new URLSearchParams()
    Object.entries(newFilters).forEach(([k, v]) => v && params.set(k, v))
    router.push(`/freelancers?${params.toString()}`)
  }

  const clearFilters = () => {
    const reset = { q: '', availability: '', level: '', min_rate: '', max_rate: '' }
    setFilters(reset)
    router.push('/freelancers')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="section-title mb-1">Find Talent</h1>
        <p className="text-gray-500">{totalCount.toLocaleString()} skilled professionals available</p>
      </div>

      {/* Search & filters */}
      <form onSubmit={e => { e.preventDefault(); applyFilters() }} className="flex gap-3 mb-6">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={filters.q} onChange={e => setFilters(f => ({ ...f, q: e.target.value }))}
            className="input pl-11 py-3 text-base" placeholder="Search by name, skill, or headline..." />
        </div>
        <button type="submit" className="btn-primary">Search</button>
        <button type="button" onClick={() => setShowFilters(!showFilters)}
          className={cn('btn-secondary', showFilters && 'bg-brand-50 border-brand-200 text-brand-700')}>
          <SlidersHorizontal size={16} />
          <span className="hidden sm:inline ml-2">Filters</span>
          {hasFilters && <span className="w-2 h-2 bg-brand-500 rounded-full ml-1" />}
        </button>
      </form>

      {showFilters && (
        <div className="card p-5 mb-6 grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fade-in">
          <div>
            <label className="label">Availability</label>
            <select value={filters.availability} onChange={e => setFilters(f => ({ ...f, availability: e.target.value }))} className="input">
              <option value="">Any</option>
              <option value="available">Available</option>
              <option value="busy">Busy</option>
            </select>
          </div>
          <div>
            <label className="label">Experience Level</label>
            <select value={filters.level} onChange={e => setFilters(f => ({ ...f, level: e.target.value }))} className="input">
              <option value="">Any</option>
              <option value="entry">Entry Level</option>
              <option value="intermediate">Intermediate</option>
              <option value="expert">Expert</option>
            </select>
          </div>
          <div>
            <label className="label">Min Rate (£/hr)</label>
            <input type="number" min="0" value={filters.min_rate} onChange={e => setFilters(f => ({ ...f, min_rate: e.target.value }))}
              className="input" placeholder="e.g. 25" />
          </div>
          <div>
            <label className="label">Max Rate (£/hr)</label>
            <input type="number" min="0" value={filters.max_rate} onChange={e => setFilters(f => ({ ...f, max_rate: e.target.value }))}
              className="input" placeholder="e.g. 150" />
          </div>
          <div className="col-span-2 sm:col-span-4 flex gap-3">
            <button onClick={() => applyFilters()} className="btn-primary flex-1 justify-center">Apply Filters</button>
            {hasFilters && <button onClick={clearFilters} className="btn-secondary gap-2"><X size={14} /> Clear</button>}
          </div>
        </div>
      )}

      {/* Popular skills filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {['All', 'React', 'Node.js', 'Python', 'UI/UX Design', 'WordPress', 'SEO', 'Mobile App', 'Data Science'].map(skill => (
          <button key={skill}
            onClick={() => {
              const nf = { ...filters, q: skill === 'All' ? '' : skill }
              setFilters(nf); applyFilters(nf)
            }}
            className={cn('badge py-1.5 px-3 whitespace-nowrap cursor-pointer transition-colors',
              (skill === 'All' && !filters.q) || filters.q === skill
                ? 'bg-brand-600 text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-300')}>
            {skill}
          </button>
        ))}
      </div>

      {/* Freelancer grid */}
      {initialFreelancers.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Search size={32} className="text-gray-300" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">No freelancers found</h3>
          <p className="text-gray-500 text-sm mb-4">Try adjusting your search or filters</p>
          <button onClick={clearFilters} className="btn-secondary">Clear all filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {initialFreelancers.map(f => <FreelancerCard key={f.id} freelancer={f} />)}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-12">
          <button
            onClick={() => {
              const params = new URLSearchParams()
              Object.entries(filters).forEach(([k, v]) => v && params.set(k, v))
              params.set('page', String(page - 1))
              router.push(`/freelancers?${params.toString()}`)
            }}
            disabled={page <= 1}
            className="btn-secondary gap-2 disabled:opacity-40"
          >
            <ChevronLeft size={16} /> Previous
          </button>
          <span className="text-sm text-gray-500 px-4">Page {page} of {totalPages}</span>
          <button
            onClick={() => {
              const params = new URLSearchParams()
              Object.entries(filters).forEach(([k, v]) => v && params.set(k, v))
              params.set('page', String(page + 1))
              router.push(`/freelancers?${params.toString()}`)
            }}
            disabled={page >= totalPages}
            className="btn-primary gap-2 disabled:opacity-40"
          >
            Next <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  )
}

'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from 'lucide-react'
import JobCard from '@/components/jobs/JobCard'
import type { Job, JobCategory } from '@/types'
import { cn } from '@/lib/utils'

interface Props {
  initialJobs: Job[]
  categories: JobCategory[]
  totalCount: number
  page: number
  perPage: number
  searchParams: Record<string, string | undefined>
}

export default function JobsClient({ initialJobs, categories, totalCount, page, perPage, searchParams }: Props) {
  const router = useRouter()
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    q: searchParams.q || '',
    category: searchParams.category || '',
    type: searchParams.type || '',
    level: searchParams.level || '',
    location: searchParams.location || '',
  })

  const totalPages = Math.ceil(totalCount / perPage)

  const applyFilters = (newFilters = filters) => {
    const params = new URLSearchParams()
    Object.entries(newFilters).forEach(([k, v]) => v && params.set(k, v))
    router.push(`/jobs?${params.toString()}`)
  }

  const clearFilters = () => {
    const reset = { q: '', category: '', type: '', level: '', location: '' }
    setFilters(reset)
    router.push('/jobs')
  }

  const hasFilters = Object.values(filters).some(v => v)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="section-title mb-1">Browse Jobs</h1>
        <p className="text-gray-500">{totalCount.toLocaleString()} opportunities available</p>
      </div>

      {/* Search bar */}
      <form onSubmit={e => { e.preventDefault(); applyFilters() }} className="flex gap-3 mb-6">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={filters.q}
            onChange={e => setFilters(f => ({ ...f, q: e.target.value }))}
            className="input pl-11 py-3 text-base"
            placeholder="Search jobs, skills, or keywords..."
          />
        </div>
        <button type="submit" className="btn-primary">Search</button>
        <button type="button" onClick={() => setShowFilters(!showFilters)}
          className={cn('btn-secondary gap-2', showFilters && 'bg-brand-50 border-brand-200 text-brand-700')}>
          <SlidersHorizontal size={16} />
          <span className="hidden sm:inline">Filters</span>
          {hasFilters && <span className="w-2 h-2 bg-brand-500 rounded-full" />}
        </button>
      </form>

      {/* Filters panel */}
      {showFilters && (
        <div className="card p-5 mb-6 grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fade-in">
          {/* Category */}
          <div>
            <label className="label">Category</label>
            <select value={filters.category} onChange={e => setFilters(f => ({ ...f, category: e.target.value }))}
              className="input">
              <option value="">All Categories</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          {/* Budget type */}
          <div>
            <label className="label">Budget Type</label>
            <select value={filters.type} onChange={e => setFilters(f => ({ ...f, type: e.target.value }))} className="input">
              <option value="">Any</option>
              <option value="fixed">Fixed Price</option>
              <option value="hourly">Hourly Rate</option>
            </select>
          </div>

          {/* Experience level */}
          <div>
            <label className="label">Experience Level</label>
            <select value={filters.level} onChange={e => setFilters(f => ({ ...f, level: e.target.value }))} className="input">
              <option value="">Any Level</option>
              <option value="entry">Entry Level</option>
              <option value="intermediate">Intermediate</option>
              <option value="expert">Expert</option>
            </select>
          </div>

          {/* Location type */}
          <div>
            <label className="label">Location</label>
            <select value={filters.location} onChange={e => setFilters(f => ({ ...f, location: e.target.value }))} className="input">
              <option value="">Any</option>
              <option value="remote">Remote</option>
              <option value="onsite">On-site</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </div>

          <div className="col-span-2 sm:col-span-4 flex gap-3">
            <button onClick={() => applyFilters()} className="btn-primary flex-1 justify-center">Apply Filters</button>
            {hasFilters && (
              <button onClick={clearFilters} className="btn-secondary gap-2">
                <X size={14} /> Clear
              </button>
            )}
          </div>
        </div>
      )}

      {/* Category pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        <button onClick={() => { setFilters(f => ({ ...f, category: '' })); applyFilters({ ...filters, category: '' }) }}
          className={cn('badge py-1.5 px-3 whitespace-nowrap cursor-pointer transition-colors',
            !filters.category ? 'bg-brand-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-300')}>
          All
        </button>
        {categories.slice(0, 8).map(c => (
          <button key={c.id}
            onClick={() => { const nf = { ...filters, category: c.id }; setFilters(nf); applyFilters(nf) }}
            className={cn('badge py-1.5 px-3 whitespace-nowrap cursor-pointer transition-colors',
              filters.category === c.id ? 'bg-brand-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-300')}>
            {c.icon} {c.name}
          </button>
        ))}
      </div>

      {/* Jobs grid */}
      {initialJobs.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Search size={32} className="text-gray-300" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">No jobs found</h3>
          <p className="text-gray-500 text-sm mb-4">Try adjusting your search or filters</p>
          <button onClick={clearFilters} className="btn-secondary">Clear all filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {initialJobs.map(job => <JobCard key={job.id} job={job} />)}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-12">
          <button
            onClick={() => {
              const params = new URLSearchParams()
              Object.entries(filters).forEach(([k, v]) => v && params.set(k, v))
              params.set('page', String(page - 1))
              router.push(`/jobs?${params.toString()}`)
            }}
            disabled={page <= 1}
            className="btn-secondary gap-2 disabled:opacity-40"
          >
            <ChevronLeft size={16} /> Previous
          </button>

          <span className="text-sm text-gray-500 px-4">
            Page {page} of {totalPages}
          </span>

          <button
            onClick={() => {
              const params = new URLSearchParams()
              Object.entries(filters).forEach(([k, v]) => v && params.set(k, v))
              params.set('page', String(page + 1))
              router.push(`/jobs?${params.toString()}`)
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

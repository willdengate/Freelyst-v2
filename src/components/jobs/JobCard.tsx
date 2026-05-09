import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Clock, Users, Bookmark, Star } from 'lucide-react'
import { cn, formatBudget, timeAgo, getAvatarUrl, truncate } from '@/lib/utils'
import type { Job } from '@/types'

interface Props {
  job: Job
  isSaved?: boolean
  onSave?: (jobId: string) => void
  compact?: boolean
}

export default function JobCard({ job, isSaved, onSave, compact }: Props) {
  const client = job.profiles
  const category = job.job_categories

  return (
    <div className={cn('card hover:shadow-md transition-all duration-200 group animate-fade-in', compact ? 'p-4' : 'p-6')}>
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-start gap-3 min-w-0">
          <Image
            src={client?.avatar_url || getAvatarUrl(client?.full_name || null, job.client_id)}
            alt={client?.full_name || 'Client'}
            width={40} height={40}
            className="rounded-xl object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="text-xs text-gray-400 truncate">{client?.full_name || 'Anonymous Client'}</p>
            {category && (
              <span className="text-xs bg-brand-50 text-brand-600 px-2 py-0.5 rounded-full">
                {category.icon} {category.name}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {job.is_featured && (
            <span className="badge bg-accent-100 text-accent-700">
              <Star size={10} /> Featured
            </span>
          )}
          <span className={cn('badge', job.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600')}>
            {job.status === 'open' ? 'Open' : job.status}
          </span>
        </div>
      </div>

      {/* Title & Description */}
      <Link href={`/jobs/${job.id}`}>
        <h3 className="font-semibold text-gray-900 group-hover:text-brand-600 transition-colors mb-2 leading-snug">
          {job.title}
        </h3>
      </Link>
      {!compact && (
        <p className="text-sm text-gray-500 leading-relaxed mb-4">
          {truncate(job.description, 140)}
        </p>
      )}

      {/* Skills */}
      {job.skills_required && job.skills_required.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {job.skills_required.slice(0, 4).map(skill => (
            <span key={skill} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-lg">
              {skill}
            </span>
          ))}
          {job.skills_required.length > 4 && (
            <span className="text-xs text-gray-400 px-2 py-1">+{job.skills_required.length - 4} more</span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
        <div>
          <p className="font-semibold text-gray-900 text-sm">
            {formatBudget(job.budget_min, job.budget_max, job.budget_type)}
          </p>
          <div className="flex items-center gap-3 mt-1">
            <span className="flex items-center gap-1 text-xs text-gray-400">
              <Clock size={11} /> {timeAgo(job.created_at)}
            </span>
            <span className="flex items-center gap-1 text-xs text-gray-400">
              <Users size={11} /> {job.proposal_count} proposals
            </span>
            {job.location_type && (
              <span className="flex items-center gap-1 text-xs text-gray-400">
                <MapPin size={11} /> {job.location_type}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {onSave && (
            <button
              onClick={() => onSave(job.id)}
              className={cn('p-2 rounded-lg transition-colors', isSaved ? 'text-brand-600 bg-brand-50' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50')}
            >
              <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          )}
          <Link href={`/jobs/${job.id}`} className="btn-primary text-xs py-2 px-4">
            View Job
          </Link>
        </div>
      </div>
    </div>
  )
}

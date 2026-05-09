import Link from 'next/link'
import Image from 'next/image'
import { Star, MapPin, CheckCircle, Award } from 'lucide-react'
import { cn, formatCurrency, getAvatarUrl } from '@/lib/utils'
import type { FreelancerProfile } from '@/types'

interface Props {
  freelancer: FreelancerProfile
}

export default function FreelancerCard({ freelancer }: Props) {
  const profile = freelancer.profiles
  const skills = freelancer.freelancer_skills?.slice(0, 5) || []

  const availabilityColors = {
    available: 'bg-green-400',
    busy: 'bg-yellow-400',
    unavailable: 'bg-red-400',
  }

  return (
    <div className="card p-6 hover:shadow-md transition-all duration-200 group animate-fade-in">
      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        <div className="relative shrink-0">
          <Image
            src={profile?.avatar_url || getAvatarUrl(profile?.full_name || null, freelancer.user_id)}
            alt={profile?.full_name || 'Freelancer'}
            width={56} height={56}
            className="rounded-2xl object-cover"
          />
          <span className={cn(
            'absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white',
            availabilityColors[freelancer.availability]
          )} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <Link href={`/freelancers/${freelancer.user_id}`}>
              <h3 className="font-semibold text-gray-900 group-hover:text-brand-600 transition-colors truncate">
                {profile?.full_name || 'Freelancer'}
              </h3>
            </Link>
            {profile?.is_verified && (
              <CheckCircle size={14} className="text-brand-500 shrink-0" />
            )}
            {freelancer.top_rated && (
              <Award size={14} className="text-accent-500 shrink-0" />
            )}
          </div>
          <p className="text-sm text-gray-500 truncate mt-0.5">
            {freelancer.headline || 'Freelance Professional'}
          </p>
          {profile?.location && (
            <span className="flex items-center gap-1 text-xs text-gray-400 mt-1">
              <MapPin size={11} /> {profile.location}
            </span>
          )}
        </div>
      </div>

      {/* Rating & Jobs */}
      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-1">
          <Star size={14} className="text-accent-500 fill-accent-500" />
          <span className="font-semibold text-sm">{freelancer.rating.toFixed(1)}</span>
          <span className="text-xs text-gray-400">({freelancer.review_count})</span>
        </div>
        <span className="text-gray-300">·</span>
        <span className="text-xs text-gray-500">{freelancer.jobs_completed} jobs</span>
        <span className="text-gray-300">·</span>
        <span className={cn('text-xs font-medium', freelancer.availability === 'available' ? 'text-green-600' : 'text-gray-500')}>
          {freelancer.availability === 'available' ? 'Available now' : freelancer.availability}
        </span>
      </div>

      {/* Skills */}
      {skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {skills.map(fs => (
            <span key={fs.skill_id} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-lg">
              {fs.skills?.name}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
        <div>
          <p className="font-bold text-gray-900">
            {freelancer.hourly_rate ? `${formatCurrency(freelancer.hourly_rate)}/hr` : 'Rate negotiable'}
          </p>
          <p className="text-xs text-gray-400 mt-0.5">{freelancer.response_time} response</p>
        </div>
        <Link href={`/freelancers/${freelancer.user_id}`} className="btn-secondary text-xs py-2 px-4">
          View Profile
        </Link>
      </div>
    </div>
  )
}

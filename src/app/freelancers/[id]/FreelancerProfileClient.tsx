'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Star, MapPin, CheckCircle, Award, Clock, Briefcase, Globe, MessageSquare, ExternalLink } from 'lucide-react'
import { cn, formatCurrency, formatDate, getAvatarUrl, AVAILABILITY_COLORS, AVAILABILITY_LABELS, EXPERIENCE_LABELS } from '@/lib/utils'
import type { Profile, FreelancerProfile, PortfolioItem, Review } from '@/types'

interface Props {
  profile: Profile
  freelancerProfile: FreelancerProfile | null
  portfolio: PortfolioItem[]
  reviews: Review[]
  currentUserId: string | null
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} size={14} className={i <= rating ? 'text-accent-500 fill-accent-500' : 'text-gray-200 fill-gray-200'} />
      ))}
    </div>
  )
}

export default function FreelancerProfileClient({ profile, freelancerProfile: fp, portfolio, reviews, currentUserId }: Props) {
  const router = useRouter()
  const isOwn = currentUserId === profile.id

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Profile card */}
          <div className="card p-7 text-center">
            <div className="relative inline-block mb-4">
              <Image
                src={profile.avatar_url || getAvatarUrl(profile.full_name, profile.id)}
                alt={profile.full_name || 'Freelancer'}
                width={100} height={100}
                className="rounded-2xl object-cover mx-auto"
              />
              {fp && (
                <span className={cn(
                  'absolute -bottom-1 -right-1 text-xs px-2 py-0.5 rounded-full font-medium border-2 border-white',
                  AVAILABILITY_COLORS[fp.availability]
                )}>
                  {fp.availability === 'available' ? '●' : '◐'}
                </span>
              )}
            </div>

            <div className="flex items-center justify-center gap-2 mb-1">
              <h1 className="font-display font-bold text-xl text-gray-900">{profile.full_name}</h1>
              {profile.is_verified && <CheckCircle size={18} className="text-brand-500 shrink-0" />}
              {fp?.top_rated && <Award size={18} className="text-accent-500 shrink-0" />}
            </div>

            {fp?.headline && (
              <p className="text-gray-500 text-sm mb-3">{fp.headline}</p>
            )}

            {profile.location && (
              <p className="text-xs text-gray-400 flex items-center justify-center gap-1 mb-4">
                <MapPin size={12} /> {profile.location}
              </p>
            )}

            {fp && (
              <div className="flex justify-center gap-1 mb-4">
                <StarRating rating={Math.round(fp.rating)} />
                <span className="text-sm font-semibold text-gray-900 ml-1">{fp.rating.toFixed(1)}</span>
                <span className="text-sm text-gray-400">({fp.review_count} reviews)</span>
              </div>
            )}

            {fp && (
              <span className={cn('badge text-sm px-3 py-1 mb-5', AVAILABILITY_COLORS[fp.availability])}>
                {AVAILABILITY_LABELS[fp.availability]}
              </span>
            )}

            {/* Action buttons */}
            <div className="space-y-2.5 mt-5">
              {isOwn ? (
                <Link href="/profile/edit" className="btn-secondary w-full justify-center">
                  Edit Profile
                </Link>
              ) : (
                <>
                  <Link href={currentUserId ? `/messages?user=${profile.id}` : '/auth/login'}
                    className="btn-primary w-full justify-center gap-2">
                    <MessageSquare size={16} /> Send Message
                  </Link>
                  <button className="btn-secondary w-full justify-center">
                    Hire Now
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Stats */}
          {fp && (
            <div className="card p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Stats</h3>
              <div className="space-y-3">
                {[
                  { label: 'Hourly Rate', value: fp.hourly_rate ? `${formatCurrency(fp.hourly_rate)}/hr` : 'Negotiable' },
                  { label: 'Jobs Completed', value: fp.jobs_completed.toString() },
                  { label: 'Total Earned', value: fp.total_earned > 0 ? formatCurrency(fp.total_earned) : 'N/A' },
                  { label: 'Response Time', value: fp.response_time },
                  { label: 'Experience', value: EXPERIENCE_LABELS[fp.experience_level] },
                  { label: 'Member Since', value: formatDate(profile.member_since) },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-gray-400">{label}</span>
                    <span className="font-medium text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Links */}
          {profile.website && (
            <div className="card p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Links</h3>
              <a href={profile.website} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-brand-600 hover:text-brand-700 transition-colors">
                <Globe size={14} /> {profile.website} <ExternalLink size={12} />
              </a>
            </div>
          )}
        </div>

        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* About */}
          {profile.bio && (
            <div className="card p-7">
              <h2 className="font-semibold text-lg mb-3">About</h2>
              <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">{profile.bio}</p>
            </div>
          )}

          {/* Skills */}
          {fp?.freelancer_skills && fp.freelancer_skills.length > 0 && (
            <div className="card p-7">
              <h2 className="font-semibold text-lg mb-4">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {fp.freelancer_skills.map(fs => (
                  <span key={fs.skill_id} className="badge bg-brand-50 text-brand-700 py-1.5 px-3">
                    {fs.skills?.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Portfolio */}
          {portfolio.length > 0 && (
            <div className="card p-7">
              <h2 className="font-semibold text-lg mb-4">Portfolio</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {portfolio.map(item => (
                  <div key={item.id} className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                    {item.image_url && (
                      <Image src={item.image_url} alt={item.title} width={400} height={200} className="w-full h-40 object-cover" />
                    )}
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 text-sm mb-1">{item.title}</h3>
                      {item.description && <p className="text-xs text-gray-500 line-clamp-2">{item.description}</p>}
                      {item.project_url && (
                        <a href={item.project_url} target="_blank" rel="noopener noreferrer"
                          className="flex items-center gap-1 text-xs text-brand-600 mt-2 hover:text-brand-700">
                          <ExternalLink size={11} /> View project
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reviews */}
          <div className="card p-7">
            <h2 className="font-semibold text-lg mb-4">
              Reviews <span className="text-gray-400 font-normal text-base">({reviews.length})</span>
            </h2>
            {reviews.length === 0 ? (
              <p className="text-gray-400 text-sm">No reviews yet</p>
            ) : (
              <div className="space-y-5">
                {reviews.map(review => {
                  const reviewer = review.reviewer as any
                  return (
                    <div key={review.id} className="pb-5 border-b border-gray-50 last:border-0 last:pb-0">
                      <div className="flex items-start gap-3 mb-2">
                        <Image
                          src={reviewer?.avatar_url || getAvatarUrl(reviewer?.full_name, review.reviewer_id)}
                          alt={reviewer?.full_name || 'Reviewer'}
                          width={36} height={36}
                          className="rounded-xl object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-sm text-gray-900">{reviewer?.full_name || 'Anonymous'}</p>
                            <span className="text-xs text-gray-400">{formatDate(review.created_at)}</span>
                          </div>
                          <StarRating rating={review.rating} />
                        </div>
                      </div>
                      {review.comment && (
                        <p className="text-sm text-gray-600 ml-12 leading-relaxed">{review.comment}</p>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export type UserType = 'freelancer' | 'client' | 'both'
export type JobStatus = 'open' | 'in_progress' | 'completed' | 'cancelled' | 'paused'
export type ProposalStatus = 'pending' | 'shortlisted' | 'accepted' | 'rejected' | 'withdrawn'
export type ContractStatus = 'active' | 'completed' | 'cancelled' | 'disputed' | 'paused'
export type Availability = 'available' | 'busy' | 'unavailable'
export type ExperienceLevel = 'entry' | 'intermediate' | 'expert'
export type BudgetType = 'fixed' | 'hourly'
export type LocationType = 'remote' | 'onsite' | 'hybrid'
export type NotificationType = 'proposal' | 'message' | 'contract' | 'review' | 'payment' | 'system'

export interface Profile {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  user_type: UserType
  bio: string | null
  location: string | null
  website: string | null
  phone: string | null
  member_since: string
  is_verified: boolean
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface FreelancerProfile {
  id: string
  user_id: string
  headline: string | null
  hourly_rate: number | null
  availability: Availability
  experience_level: ExperienceLevel
  total_earned: number
  jobs_completed: number
  response_time: string
  rating: number
  review_count: number
  top_rated: boolean
  created_at: string
  updated_at: string
  profiles?: Profile
  freelancer_skills?: FreelancerSkill[]
  portfolio_items?: PortfolioItem[]
}

export interface Skill {
  id: string
  name: string
  category: string
}

export interface FreelancerSkill {
  freelancer_id: string
  skill_id: string
  skills?: Skill
}

export interface PortfolioItem {
  id: string
  freelancer_id: string
  title: string
  description: string | null
  image_url: string | null
  project_url: string | null
  tags: string[] | null
  created_at: string
}

export interface JobCategory {
  id: string
  name: string
  icon: string | null
  description: string | null
  job_count: number
}

export interface Job {
  id: string
  client_id: string
  title: string
  description: string
  category_id: string | null
  budget_type: BudgetType
  budget_min: number | null
  budget_max: number | null
  duration: string | null
  experience_level: ExperienceLevel
  status: JobStatus
  skills_required: string[] | null
  location_type: LocationType
  location: string | null
  proposal_count: number
  views: number
  is_featured: boolean
  expires_at: string | null
  created_at: string
  updated_at: string
  profiles?: Profile
  job_categories?: JobCategory
  proposals?: Proposal[]
  saved_jobs?: { user_id: string }[]
}

export interface Proposal {
  id: string
  job_id: string
  freelancer_id: string
  cover_letter: string
  bid_amount: number
  delivery_time: string
  status: ProposalStatus
  created_at: string
  updated_at: string
  profiles?: Profile
  freelancer_profiles?: FreelancerProfile
  jobs?: Job
}

export interface Contract {
  id: string
  job_id: string
  proposal_id: string | null
  client_id: string
  freelancer_id: string
  title: string
  description: string | null
  amount: number
  start_date: string | null
  end_date: string | null
  status: ContractStatus
  created_at: string
  updated_at: string
  client?: Profile
  freelancer?: Profile
  jobs?: Job
}

export interface Conversation {
  id: string
  participant_1: string
  participant_2: string
  job_id: string | null
  last_message: string | null
  last_message_at: string
  created_at: string
  participant1?: Profile
  participant2?: Profile
  jobs?: Job
  messages?: Message[]
}

export interface Message {
  id: string
  conversation_id: string
  sender_id: string
  content: string
  is_read: boolean
  created_at: string
  sender?: Profile
}

export interface Review {
  id: string
  contract_id: string
  reviewer_id: string
  reviewee_id: string
  rating: number
  comment: string | null
  review_type: 'client_to_freelancer' | 'freelancer_to_client'
  created_at: string
  reviewer?: Profile
}

export interface Notification {
  id: string
  user_id: string
  title: string
  message: string
  type: NotificationType
  is_read: boolean
  link: string | null
  created_at: string
}

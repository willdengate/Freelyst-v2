import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Search, ArrowRight, Star, Shield, Zap, Users, Briefcase, TrendingUp, CheckCircle2 } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import JobCard from '@/components/jobs/JobCard'
import FreelancerCard from '@/components/freelancers/FreelancerCard'
import type { Job, FreelancerProfile, JobCategory } from '@/types'

export default async function HomePage() {
  const supabase = createClient()

  const [{ data: jobs }, { data: freelancers }, { data: categories }] = await Promise.all([
    supabase
      .from('jobs')
      .select('*, profiles(*), job_categories(*)')
      .eq('status', 'open')
      .eq('is_featured', true)
      .order('created_at', { ascending: false })
      .limit(6),
    supabase
      .from('freelancer_profiles')
      .select('*, profiles(*), freelancer_skills(*, skills(*))')
      .eq('availability', 'available')
      .gte('rating', 4)
      .order('rating', { ascending: false })
      .limit(6),
    supabase
      .from('job_categories')
      .select('*')
      .order('job_count', { ascending: false })
      .limit(10),
  ])

  const stats = [
    { label: 'Active Freelancers', value: '12,000+' },
    { label: 'Jobs Posted', value: '8,500+' },
    { label: 'Businesses Served', value: '3,200+' },
    { label: 'Success Rate', value: '96%' },
  ]

  const features = [
    { icon: Shield, title: 'Secure Payments', desc: 'Escrow protection ensures you only pay for work you\'re satisfied with.' },
    { icon: Star, title: 'Verified Reviews', desc: 'Transparent ratings from real clients and freelancers on every profile.' },
    { icon: Zap, title: 'Fast Matching', desc: 'Get proposals from qualified freelancers within hours of posting.' },
    { icon: TrendingUp, title: 'Grow Your Business', desc: 'Access top UK talent to scale your projects on demand.' },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '32px 32px'
          }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur text-white text-sm px-4 py-2 rounded-full mb-6 border border-white/20">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              3,200+ businesses trust Freelyst
            </div>
            <h1 className="font-display font-bold text-4xl md:text-6xl leading-tight mb-6">
              Find the perfect<br />
              <span className="text-accent-300">UK freelancer</span><br />
              for any project
            </h1>
            <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl">
              Connect with skilled professionals across web development, design, marketing, and more. Post your project for free and get proposals within hours.
            </p>

            {/* Search bar */}
            <form action="/jobs" method="GET" className="flex gap-3 max-w-2xl">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  name="q"
                  type="text"
                  placeholder="Search for skills, services, or jobs..."
                  className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-900 text-base focus:outline-none focus:ring-2 focus:ring-accent-400 shadow-lg"
                />
              </div>
              <button type="submit" className="bg-accent-500 hover:bg-accent-600 text-gray-900 font-bold px-6 py-4 rounded-2xl transition-colors shadow-lg whitespace-nowrap">
                Search
              </button>
            </form>

            <div className="flex flex-wrap gap-2 mt-5">
              {['React Developer', 'Logo Design', 'SEO Expert', 'Content Writing', 'Mobile App'].map(tag => (
                <Link key={tag} href={`/jobs?q=${encodeURIComponent(tag)}`}
                  className="text-xs bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1.5 rounded-full transition-colors">
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="relative bg-brand-900/50 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map(({ label, value }) => (
                <div key={label} className="text-center">
                  <p className="font-display font-bold text-2xl md:text-3xl text-white">{value}</p>
                  <p className="text-blue-200 text-sm mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="section-title">Browse by Category</h2>
            <p className="text-gray-500 mt-2">Explore opportunities across every discipline</p>
          </div>
          <Link href="/jobs" className="btn-ghost hidden sm:inline-flex">
            View all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {(categories as JobCategory[])?.map(cat => (
            <Link key={cat.id} href={`/jobs?category=${cat.id}`}
              className="group card p-5 hover:border-brand-200 hover:shadow-md transition-all duration-200 text-center">
              <div className="text-4xl mb-3">{cat.icon}</div>
              <h3 className="font-semibold text-sm text-gray-900 group-hover:text-brand-600 transition-colors">
                {cat.name}
              </h3>
              <p className="text-xs text-gray-400 mt-1">{cat.job_count} jobs</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Jobs */}
      {jobs && jobs.length > 0 && (
        <section className="bg-gray-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="section-title">Featured Jobs</h2>
                <p className="text-gray-500 mt-2">Hand-picked opportunities from top clients</p>
              </div>
              <Link href="/jobs" className="btn-ghost hidden sm:inline-flex">
                All jobs <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(jobs as Job[]).map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
            <div className="text-center mt-10">
              <Link href="/jobs" className="btn-primary">
                Browse All Jobs <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Top Freelancers */}
      {freelancers && freelancers.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="section-title">Top Freelancers</h2>
              <p className="text-gray-500 mt-2">Connect with verified UK professionals</p>
            </div>
            <Link href="/freelancers" className="btn-ghost hidden sm:inline-flex">
              All freelancers <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(freelancers as FreelancerProfile[]).map(fp => (
              <FreelancerCard key={fp.id} freelancer={fp} />
            ))}
          </div>
        </section>
      )}

      {/* Features */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">Why choose Freelyst?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Built for the UK market with features that protect both clients and freelancers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center">
                <div className="w-14 h-14 bg-brand-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon size={28} className="text-brand-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <h2 className="section-title">How it Works</h2>
          <p className="text-gray-500 mt-2">Get started in minutes</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* For clients */}
          <div>
            <h3 className="font-display font-bold text-xl mb-6 flex items-center gap-2">
              <Briefcase size={22} className="text-brand-600" /> For Clients
            </h3>
            {[
              { step: '1', title: 'Post Your Project', desc: 'Describe your requirements, set a budget, and post for free in minutes.' },
              { step: '2', title: 'Review Proposals', desc: 'Receive competitive bids from qualified freelancers within hours.' },
              { step: '3', title: 'Hire with Confidence', desc: 'Review profiles, portfolios, and ratings before making your decision.' },
              { step: '4', title: 'Pay Securely', desc: 'Release payment only when you\'re satisfied with the completed work.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex gap-4 mb-6">
                <div className="w-10 h-10 bg-brand-600 text-white rounded-xl flex items-center justify-center font-bold shrink-0">
                  {step}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{title}</h4>
                  <p className="text-gray-500 text-sm mt-1">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* For freelancers */}
          <div>
            <h3 className="font-display font-bold text-xl mb-6 flex items-center gap-2">
              <Users size={22} className="text-brand-600" /> For Freelancers
            </h3>
            {[
              { step: '1', title: 'Create Your Profile', desc: 'Showcase your skills, portfolio, and experience in a professional profile.' },
              { step: '2', title: 'Find Relevant Jobs', desc: 'Browse curated opportunities that match your skills and experience.' },
              { step: '3', title: 'Submit Proposals', desc: 'Write personalised cover letters and bid on projects that excite you.' },
              { step: '4', title: 'Get Paid Safely', desc: 'Secure, on-time payments directly to your preferred account.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex gap-4 mb-6">
                <div className="w-10 h-10 bg-accent-500 text-gray-900 rounded-xl flex items-center justify-center font-bold shrink-0">
                  {step}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{title}</h4>
                  <p className="text-gray-500 text-sm mt-1">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-600 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">Ready to get started?</h2>
          <p className="text-blue-100 text-lg mb-8">Join thousands of UK businesses and freelancers already using Freelyst</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup?type=client" className="bg-white text-brand-700 hover:bg-blue-50 font-bold px-8 py-4 rounded-2xl transition-colors shadow-lg">
              Hire a Freelancer
            </Link>
            <Link href="/auth/signup?type=freelancer" className="border-2 border-white text-white hover:bg-white/10 font-bold px-8 py-4 rounded-2xl transition-colors">
              Find Work
            </Link>
          </div>
          <div className="flex items-center justify-center gap-6 mt-8 text-blue-200 text-sm">
            {['Free to join', 'No setup fees', 'Cancel anytime'].map(item => (
              <span key={item} className="flex items-center gap-1.5">
                <CheckCircle2 size={14} /> {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

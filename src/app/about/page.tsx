import Link from 'next/link'
import { Users, Globe, Shield, Zap } from 'lucide-react'

export default function AboutPage() {
  const stats = [
    { value: '12,000+', label: 'Freelancers' },
    { value: '8,500+', label: 'Projects Posted' },
    { value: '96%', label: 'Success Rate' },
    { value: '50+', label: 'Skills Categories' },
  ]

  const values = [
    {
      icon: Users,
      title: 'Community First',
      description: 'We believe in building a community where both freelancers and clients thrive together. Every feature we build serves both sides of the marketplace.',
    },
    {
      icon: Globe,
      title: 'UK Focused',
      description: 'Built specifically for the UK market, we understand local business needs, time zones, and professional standards that matter to British businesses.',
    },
    {
      icon: Shield,
      title: 'Trust & Safety',
      description: 'We verify freelancers, protect payments, and provide dispute resolution so you can work with confidence on every project.',
    },
    {
      icon: Zap,
      title: 'Fast & Simple',
      description: 'No complicated processes. Post a job in minutes, find a freelancer the same day, and get your project started quickly.',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-600 to-brand-800 text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">About Freelyst</h1>
          <p className="text-xl text-brand-100 max-w-2xl mx-auto">
            The UK's premier freelance marketplace connecting talented professionals with businesses that need them.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100 py-12 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-4xl font-bold text-brand-600 mb-1">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                Freelyst was founded with a simple goal: make it easy for UK businesses to find talented freelancers, and for freelancers to find great work.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                The UK has an incredible pool of creative, technical, and professional talent. At the same time, businesses of all sizes need flexible, skilled people to help them grow. We built the bridge.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, thousands of successful collaborations happen every month on Freelyst — from small one-off tasks to long-term partnerships.
              </p>
            </div>
            <div className="bg-gradient-to-br from-brand-50 to-brand-100 rounded-2xl p-10 text-center">
              <div className="text-6xl mb-4">🇬🇧</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Proudly British</h3>
              <p className="text-gray-600">Built in the UK, for the UK. Supporting British talent and businesses since day one.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">What We Stand For</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">Our values guide everything we do, from product decisions to how we support our community.</p>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((v) => (
              <div key={v.title} className="card p-8">
                <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center mb-4">
                  <v.icon className="w-6 h-6 text-brand-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{v.title}</h3>
                <p className="text-gray-600 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to get started?</h2>
          <p className="text-gray-600 mb-8">Join thousands of freelancers and clients already on Freelyst.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/auth/signup?type=freelancer" className="btn-primary px-8 py-3">Join as Freelancer</Link>
            <Link href="/auth/signup?type=client" className="btn-secondary px-8 py-3">Post a Job</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

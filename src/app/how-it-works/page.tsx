import Link from 'next/link'
import { Search, FileText, MessageSquare, Star, Briefcase, UserCheck, DollarSign, ThumbsUp } from 'lucide-react'

export default function HowItWorksPage() {
  const clientSteps = [
    { icon: FileText, step: 1, title: 'Post Your Job', desc: 'Describe your project, set your budget, and outline the skills you need. It takes less than 5 minutes.' },
    { icon: Search, step: 2, title: 'Review Proposals', desc: 'Freelancers submit tailored proposals. Browse their profiles, portfolios, and reviews to find your ideal match.' },
    { icon: MessageSquare, step: 3, title: 'Discuss & Hire', desc: 'Message candidates, clarify details, and hire the best freelancer for your project with confidence.' },
    { icon: Star, step: 4, title: 'Get It Done', desc: 'Work together, receive your deliverables, and leave a review to help the community.' },
  ]

  const freelancerSteps = [
    { icon: UserCheck, step: 1, title: 'Create Your Profile', desc: 'Showcase your skills, experience, and portfolio. A strong profile gets you noticed by the right clients.' },
    { icon: Search, step: 2, title: 'Browse Jobs', desc: 'Search thousands of UK jobs filtered by category, budget, and skill level to find work that fits you.' },
    { icon: DollarSign, step: 3, title: 'Submit Proposals', desc: 'Write a tailored proposal for each job. Show clients exactly why you\'re the right person for the project.' },
    { icon: ThumbsUp, step: 4, title: 'Get Paid & Grow', desc: 'Complete projects, collect great reviews, and build a reputation that attracts more and better clients.' },
  ]

  const faqs = [
    { q: 'Is Freelyst free to join?', a: 'Yes! Creating a profile and browsing jobs is completely free for both freelancers and clients.' },
    { q: 'How does Freelyst make money?', a: 'We charge a small service fee on completed contracts. This helps us maintain and improve the platform.' },
    { q: 'Are freelancers vetted?', a: 'Freelancers can verify their identity and credentials. Client reviews also help you assess quality before hiring.' },
    { q: 'How do I handle payments?', a: 'Payments are handled securely through the platform. Funds are released to freelancers upon project completion.' },
    { q: 'What happens if there\'s a dispute?', a: 'Our support team can help mediate disputes between clients and freelancers to reach a fair resolution.' },
    { q: 'Can I hire freelancers outside the UK?', a: 'Freelyst focuses on UK-based talent, though clients from anywhere can post jobs and hire UK freelancers.' },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-600 to-brand-800 text-white py-24 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">How Freelyst Works</h1>
          <p className="text-xl text-brand-100">Whether you're hiring or looking for work, getting started is quick and easy.</p>
        </div>
      </section>

      {/* For Clients */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="badge bg-blue-100 text-blue-700 text-sm px-4 py-1.5 mb-4 inline-block">For Clients</span>
            <h2 className="text-3xl font-bold text-gray-900">Hire great freelancers</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {clientSteps.map((step, i) => (
              <div key={step.step} className="text-center relative">
                {i < clientSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200" />
                )}
                <div className="relative z-10 w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg">
                  <step.icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-xs font-bold text-brand-600 uppercase tracking-wide mb-2">Step {step.step}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/jobs/post" className="btn-primary px-8 py-3">Post a Job Free</Link>
          </div>
        </div>
      </section>

      {/* For Freelancers */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="badge bg-amber-100 text-amber-700 text-sm px-4 py-1.5 mb-4 inline-block">For Freelancers</span>
            <h2 className="text-3xl font-bold text-gray-900">Find great work</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {freelancerSteps.map((step, i) => (
              <div key={step.step} className="text-center relative">
                {i < freelancerSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200" />
                )}
                <div className="relative z-10 w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg">
                  <step.icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-xs font-bold text-amber-600 uppercase tracking-wide mb-2">Step {step.step}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/auth/signup?type=freelancer" className="btn-primary bg-amber-500 hover:bg-amber-600 px-8 py-3">Start Freelancing</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="card p-6 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                  {faq.q}
                  <span className="text-gray-400 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-gray-600 mt-4 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-600 text-white py-16 px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
        <p className="text-brand-100 mb-8 max-w-xl mx-auto">Join the UK's fastest-growing freelance community today. It's free to sign up.</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/auth/signup" className="btn-primary bg-white text-brand-700 hover:bg-brand-50 px-8 py-3">Create Free Account</Link>
          <Link href="/jobs" className="btn-secondary border-white text-white hover:bg-brand-700 px-8 py-3">Browse Jobs</Link>
        </div>
      </section>
    </div>
  )
}

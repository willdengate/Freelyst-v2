import Link from 'next/link'
import { Twitter, Linkedin, Github, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const links = {
    Platform: [
      { label: 'Browse Jobs', href: '/jobs' },
      { label: 'Find Talent', href: '/freelancers' },
      { label: 'Post a Job', href: '/jobs/post' },
      { label: 'How it Works', href: '/how-it-works' },
    ],
    Company: [
      { label: 'About Us', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press', href: '/press' },
    ],
    Support: [
      { label: 'Help Centre', href: '/help' },
      { label: 'Community', href: '/community' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Status', href: '/status' },
    ],
    Legal: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
    ],
  }

  return (
    <footer className="bg-gray-900 text-gray-400 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-display font-bold text-xl text-white mb-3">
              <span className="bg-brand-600 text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black">F</span>
              Freelyst
            </Link>
            <p className="text-sm leading-relaxed mb-4">
              The UK's premier freelance marketplace connecting talented professionals with ambitious businesses.
            </p>
            <div className="flex gap-3">
              {[Twitter, Linkedin, Github, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-gray-800 hover:bg-brand-600 rounded-lg flex items-center justify-center transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h3 className="font-semibold text-white text-sm mb-4">{category}</h3>
              <ul className="space-y-2.5">
                {items.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="text-sm hover:text-white transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm">© {currentYear} Freelyst Ltd. All rights reserved. Registered in England & Wales.</p>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-gray-800 px-2 py-1 rounded">🇬🇧 United Kingdom</span>
            <span className="text-xs bg-gray-800 px-2 py-1 rounded">🔒 Secure Platform</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

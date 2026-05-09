'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Bell, MessageSquare, Menu, X, ChevronDown, Search, Briefcase, Users, LogOut, User, Settings } from 'lucide-react'
import { cn, getAvatarUrl } from '@/lib/utils'
import type { Profile } from '@/types'
import Image from 'next/image'

export default function Navbar() {
  const [user, setUser] = useState<Profile | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [unreadNotifs, setUnreadNotifs] = useState(0)
  const [unreadMessages, setUnreadMessages] = useState(0)
  const router = useRouter()
  const pathname = usePathname()
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user: authUser } } = await supabase.auth.getUser()
      if (authUser) {
        const { data } = await supabase.from('profiles').select('*').eq('id', authUser.id).single()
        if (data) setUser(data)
        // Get unread counts
        const { count: notifCount } = await supabase
          .from('notifications').select('*', { count: 'exact', head: true })
          .eq('user_id', authUser.id).eq('is_read', false)
        const { count: msgCount } = await supabase
          .from('messages').select('*', { count: 'exact', head: true })
          .eq('is_read', false)
          .neq('sender_id', authUser.id)
        setUnreadNotifs(notifCount || 0)
        setUnreadMessages(msgCount || 0)
      }
    }
    getUser()
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => getUser())
    return () => subscription.unsubscribe()
  }, [])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    setUser(null)
    router.push('/')
    router.refresh()
  }

  const navLinks = [
    { href: '/jobs', label: 'Browse Jobs', icon: Briefcase },
    { href: '/freelancers', label: 'Find Talent', icon: Users },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-display font-bold text-xl text-brand-600 shrink-0">
            <span className="bg-brand-600 text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black">F</span>
            Freelyst
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1 ml-8">
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                pathname?.startsWith(href) ? 'text-brand-600 bg-brand-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              )}>
                {label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2 ml-auto">
            {user ? (
              <>
                {/* Post a Job - for clients */}
                <Link href="/jobs/post" className="hidden md:inline-flex btn-primary text-sm py-2">
                  Post a Job
                </Link>

                {/* Messages */}
                <Link href="/messages" className="relative p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <MessageSquare size={20} />
                  {unreadMessages > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {unreadMessages}
                    </span>
                  )}
                </Link>

                {/* Notifications */}
                <Link href="/dashboard/notifications" className="relative p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <Bell size={20} />
                  {unreadNotifs > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {unreadNotifs}
                    </span>
                  )}
                </Link>

                {/* Profile dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <Image
                      src={user.avatar_url || getAvatarUrl(user.full_name, user.id)}
                      alt={user.full_name || 'User'}
                      width={32} height={32}
                      className="rounded-full object-cover"
                    />
                    <ChevronDown size={14} className="text-gray-400 hidden md:block" />
                  </button>

                  {profileOpen && (
                    <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden animate-fade-in z-50">
                      <div className="px-4 py-3 border-b border-gray-50">
                        <p className="font-semibold text-sm text-gray-900">{user.full_name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                      <div className="py-1">
                        <Link href="/dashboard" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                          <Briefcase size={16} className="text-gray-400" /> Dashboard
                        </Link>
                        <Link href={`/freelancers/${user.id}`} onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                          <User size={16} className="text-gray-400" /> My Profile
                        </Link>
                        <Link href="/profile/edit" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                          <Settings size={16} className="text-gray-400" /> Settings
                        </Link>
                      </div>
                      <div className="border-t border-gray-100 py-1">
                        <button onClick={handleSignOut} className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                          <LogOut size={16} /> Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="btn-ghost text-sm hidden sm:inline-flex">Sign In</Link>
                <Link href="/auth/signup" className="btn-primary text-sm">Get Started</Link>
              </>
            )}

            {/* Mobile menu toggle */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg ml-1">
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4 animate-fade-in">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 py-3 text-gray-700 border-b border-gray-50">
              <Icon size={18} className="text-gray-400" /> {label}
            </Link>
          ))}
          {user && (
            <Link href="/jobs/post" onClick={() => setMenuOpen(false)} className="btn-primary w-full justify-center mt-3 text-sm">
              Post a Job
            </Link>
          )}
        </div>
      )}

      {/* Backdrop for profile dropdown */}
      {profileOpen && <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />}
    </nav>
  )
}

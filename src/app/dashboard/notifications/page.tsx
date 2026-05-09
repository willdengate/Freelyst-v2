import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { timeAgo } from '@/lib/utils'
import { Bell, ArrowLeft, CheckCheck } from 'lucide-react'
import { revalidatePath } from 'next/cache'

export default async function NotificationsPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: notifications } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(50)

  const markAllRead = async () => {
    'use server'
    const sb = createClient()
    const { data: { user: u } } = await sb.auth.getUser()
    if (!u) return
    await sb.from('notifications').update({ is_read: true }).eq('user_id', u.id).eq('is_read', false)
    revalidatePath('/dashboard/notifications')
  }

  const typeIcons: Record<string, string> = {
    proposal_received: '📥',
    proposal_accepted: '✅',
    proposal_rejected: '❌',
    new_message: '💬',
    contract_started: '🤝',
    review_received: '⭐',
    job_posted: '📋',
  }

  const unreadCount = notifications?.filter((n: any) => !n.is_read).length ?? 0

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-10">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
            {unreadCount > 0 && <p className="text-gray-500 mt-1">{unreadCount} unread</p>}
          </div>
          {unreadCount > 0 && (
            <form action={markAllRead}>
              <button type="submit" className="btn-secondary flex items-center gap-2 text-sm">
                <CheckCheck className="w-4 h-4" /> Mark all read
              </button>
            </form>
          )}
        </div>

        {!notifications || notifications.length === 0 ? (
          <div className="card p-16 text-center">
            <Bell className="w-14 h-14 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No notifications</h3>
            <p className="text-gray-500">You're all caught up! We'll notify you of any activity here.</p>
          </div>
        ) : (
          <div className="card divide-y divide-gray-100">
            {notifications.map((n: any) => (
              <div key={n.id} className={`flex gap-4 p-5 ${!n.is_read ? 'bg-brand-50' : ''}`}>
                <div className="text-2xl flex-shrink-0 mt-0.5">
                  {typeIcons[n.type] || '🔔'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-sm text-gray-800">{n.message}</p>
                    {!n.is_read && <span className="w-2 h-2 rounded-full bg-brand-500 flex-shrink-0 mt-1.5" />}
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-gray-400">{timeAgo(n.created_at)}</span>
                    {n.link_url && (
                      <Link href={n.link_url} className="text-xs text-brand-600 hover:underline">View →</Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

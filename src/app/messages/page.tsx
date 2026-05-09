import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import MessagesClient from './MessagesClient'

export default async function MessagesPage({ searchParams }: { searchParams: { user?: string } }) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login?redirect=/messages')

  // Get all conversations
  const { data: conversations } = await supabase
    .from('conversations')
    .select('*, participant1:participant_1(id, full_name, avatar_url), participant2:participant_2(id, full_name, avatar_url)')
    .or(`participant_1.eq.${user.id},participant_2.eq.${user.id}`)
    .order('last_message_at', { ascending: false })

  // If navigating to a specific user, find or hint at conversation
  let activeConversation = null
  if (searchParams.user && conversations) {
    activeConversation = conversations.find(c =>
      c.participant_1 === searchParams.user || c.participant_2 === searchParams.user
    )
    // If no conversation exists yet, get the target user's profile
    if (!activeConversation) {
      const { data: targetProfile } = await supabase
        .from('profiles')
        .select('id, full_name, avatar_url')
        .eq('id', searchParams.user)
        .single()
      if (targetProfile) {
        activeConversation = { _new: true, targetProfile, participant_1: user.id, participant_2: searchParams.user }
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <MessagesClient
        currentUserId={user.id}
        conversations={conversations || []}
        activeConversation={activeConversation}
        targetUserId={searchParams.user || null}
      />
    </div>
  )
}

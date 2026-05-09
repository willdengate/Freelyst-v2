'use client'
import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { Send, MessageSquare, ArrowLeft } from 'lucide-react'
import { cn, getAvatarUrl, timeAgo } from '@/lib/utils'
import toast from 'react-hot-toast'

interface Props {
  currentUserId: string
  conversations: any[]
  activeConversation: any
  targetUserId: string | null
}

export default function MessagesClient({ currentUserId, conversations: initialConversations, activeConversation: initActive, targetUserId }: Props) {
  const [conversations, setConversations] = useState(initialConversations)
  const [active, setActive] = useState<any>(initActive)
  const [messages, setMessages] = useState<any[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [showList, setShowList] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const supabase = createClient()

  useEffect(() => {
    if (active?.id) {
      loadMessages(active.id)
    }
  }, [active?.id])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const loadMessages = async (conversationId: string) => {
    const { data } = await supabase
      .from('messages')
      .select('*, sender:sender_id(full_name, avatar_url)')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true })
    setMessages(data || [])
    // Mark as read
    await supabase.from('messages').update({ is_read: true })
      .eq('conversation_id', conversationId).neq('sender_id', currentUserId)
  }

  const getOtherUser = (conv: any) => {
    if (!conv) return null
    if (conv._new) return conv.targetProfile
    return conv.participant_1 === currentUserId ? conv.participant2 : conv.participant1
  }

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return
    setSending(true)

    try {
      let conversationId = active?.id

      if (!conversationId) {
        // Create new conversation
        const otherUserId = active?._new ? active.participant_2 : targetUserId
        if (!otherUserId) return

        // Check if it already exists
        const { data: existing } = await supabase
          .from('conversations')
          .select('id')
          .or(`and(participant_1.eq.${currentUserId},participant_2.eq.${otherUserId}),and(participant_1.eq.${otherUserId},participant_2.eq.${currentUserId})`)
          .single()

        if (existing) {
          conversationId = existing.id
        } else {
          const { data: newConv, error } = await supabase
            .from('conversations')
            .insert({ participant_1: currentUserId, participant_2: otherUserId, last_message: newMessage.trim() })
            .select()
            .single()
          if (error) throw error
          conversationId = newConv.id
          setActive((prev: any) => ({ ...prev, id: conversationId, _new: false }))
        }
      }

      const { error } = await supabase.from('messages').insert({
        conversation_id: conversationId,
        sender_id: currentUserId,
        content: newMessage.trim(),
      })
      if (error) throw error

      // Update conversation last message
      await supabase.from('conversations').update({
        last_message: newMessage.trim(),
        last_message_at: new Date().toISOString(),
      }).eq('id', conversationId)

      setNewMessage('')
      await loadMessages(conversationId)
    } catch (err: any) {
      toast.error('Failed to send message')
    } finally {
      setSending(false)
    }
  }

  const otherUser = getOtherUser(active)

  return (
    <div className="flex-1 flex overflow-hidden" style={{ height: 'calc(100vh - 65px)' }}>
      {/* Conversations list */}
      <div className={cn(
        'w-full md:w-80 lg:w-96 bg-white border-r border-gray-100 flex flex-col',
        active && !showList ? 'hidden md:flex' : 'flex'
      )}>
        <div className="p-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Messages</h2>
        </div>

        <div className="flex-1 overflow-y-auto">
          {conversations.length === 0 ? (
            <div className="text-center py-12 px-4">
              <MessageSquare size={32} className="text-gray-200 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">No conversations yet</p>
            </div>
          ) : (
            conversations.map(conv => {
              const other = getOtherUser(conv)
              const isActive = active?.id === conv.id
              return (
                <button key={conv.id}
                  onClick={() => { setActive(conv); setShowList(false) }}
                  className={cn(
                    'w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors border-b border-gray-50 text-left',
                    isActive && 'bg-brand-50'
                  )}>
                  <Image
                    src={other?.avatar_url || getAvatarUrl(other?.full_name, other?.id)}
                    alt={other?.full_name || 'User'}
                    width={44} height={44}
                    className="rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-gray-900 truncate">{other?.full_name || 'User'}</p>
                    <p className="text-xs text-gray-400 truncate">{conv.last_message || 'No messages yet'}</p>
                  </div>
                  <span className="text-xs text-gray-400 shrink-0">
                    {timeAgo(conv.last_message_at)}
                  </span>
                </button>
              )
            })
          )}
        </div>
      </div>

      {/* Chat area */}
      <div className={cn(
        'flex-1 flex flex-col bg-gray-50',
        !active || showList ? 'hidden md:flex' : 'flex'
      )}>
        {!active ? (
          <div className="flex-1 flex items-center justify-center text-center px-4">
            <div>
              <MessageSquare size={48} className="text-gray-200 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Select a conversation</h3>
              <p className="text-gray-400 text-sm">Choose a conversation from the list to start messaging</p>
            </div>
          </div>
        ) : (
          <>
            {/* Chat header */}
            <div className="bg-white border-b border-gray-100 p-4 flex items-center gap-3">
              <button onClick={() => setShowList(true)} className="md:hidden p-1 -ml-1 text-gray-500">
                <ArrowLeft size={20} />
              </button>
              {otherUser && (
                <>
                  <Image
                    src={otherUser.avatar_url || getAvatarUrl(otherUser.full_name, otherUser.id)}
                    alt={otherUser.full_name || 'User'}
                    width={38} height={38}
                    className="rounded-xl object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{otherUser.full_name}</p>
                    <p className="text-xs text-green-500">Online</p>
                  </div>
                </>
              )}
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {active._new && messages.length === 0 && (
                <div className="text-center py-8 text-sm text-gray-400">
                  Start a conversation with {otherUser?.full_name}
                </div>
              )}
              {messages.map(msg => {
                const isMe = msg.sender_id === currentUserId
                const sender = msg.sender as any
                return (
                  <div key={msg.id} className={cn('flex gap-2', isMe ? 'flex-row-reverse' : 'flex-row')}>
                    {!isMe && (
                      <Image
                        src={sender?.avatar_url || getAvatarUrl(sender?.full_name, msg.sender_id)}
                        alt={sender?.full_name || 'User'}
                        width={28} height={28}
                        className="rounded-lg object-cover mt-auto shrink-0"
                      />
                    )}
                    <div className={cn(
                      'max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl text-sm',
                      isMe
                        ? 'bg-brand-600 text-white rounded-tr-sm'
                        : 'bg-white text-gray-900 shadow-sm rounded-tl-sm'
                    )}>
                      <p className="leading-relaxed">{msg.content}</p>
                      <p className={cn('text-xs mt-1', isMe ? 'text-blue-200' : 'text-gray-400')}>
                        {timeAgo(msg.created_at)}
                      </p>
                    </div>
                  </div>
                )
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Message input */}
            <div className="bg-white border-t border-gray-100 p-4">
              <form onSubmit={handleSend} className="flex gap-3">
                <input
                  value={newMessage}
                  onChange={e => setNewMessage(e.target.value)}
                  className="input flex-1 py-3"
                  placeholder="Type a message..."
                />
                <button type="submit" disabled={sending || !newMessage.trim()} className="btn-primary px-4 py-3 rounded-xl disabled:opacity-50">
                  <Send size={18} />
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

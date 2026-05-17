
import { ChatModerationPanel } from '@/components/admin/ChatModerationPanel'

export default function AdminChatsPage() {
  return (
    <section className="page-shell py-10">
      <h1 className="text-3xl font-semibold">Moderación de chats</h1>
      <ChatModerationPanel />
    </section>
  )
}

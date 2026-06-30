import type { Chat } from "../model/Chat";

interface SidebarProps {
  chats: Chat[];
  activeChatId: number | null;
  loadingChatIds: Set<number>;
  onSelect: (id: number) => void;
  onCreate: () => void;
  onDelete: (id: number) => void;
}

export default function Sidebar({ chats, activeChatId, loadingChatIds, onSelect, onCreate, onDelete }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar__header">
        <div className="sidebar__logo-row">
          <div className="sidebar__logo-icon">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
            </svg>
          </div>
          <div>
            <span className="sidebar__brand">FinAssist</span>
            <span className="sidebar__brand-sub">Assistant Financier</span>
          </div>
        </div>

        <button className="sidebar__new" onClick={onCreate}>
          <span className="sidebar__new-icon">＋</span>
          Nouvelle conversation
        </button>
      </div>

      <div className="sidebar__section-label">Conversations</div>

      <ul className="sidebar__list">
        {[...chats].reverse().map((chat) => (
          <li
            key={chat.id}
            className={`sidebar__item ${chat.id === activeChatId ? "sidebar__item--active" : ""}`}
            onClick={() => onSelect(chat.id)}
          >
            <span className="sidebar__item-icon">💬</span>
            <span className="sidebar__item-title">{chat.title}</span>
            {loadingChatIds.has(chat.id) && (
              <span className="sidebar__spinner" title="Réponse en cours…" aria-label="En cours">
                <span className="sidebar__spinner-dot" />
                <span className="sidebar__spinner-dot" />
                <span className="sidebar__spinner-dot" />
              </span>
            )}
            <button
              className="sidebar__delete"
              title="Supprimer"
              onClick={(e) => { e.stopPropagation(); onDelete(chat.id); }}
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      <div className="sidebar__footer">
        <div className="sidebar__footer-avatar">ET</div>
        <span className="sidebar__footer-label">Session sécurisée</span>
      </div>
    </aside>
  );
}

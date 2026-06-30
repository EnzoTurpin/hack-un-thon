import { useEffect, useRef } from "react";
import InputBar from "./InputBar";
import MessageBubble from "./MessageBubble";
import type { Message } from "../model/Message";

interface ChatWindowProps {
  messages: Message[];
  onSend: (message: string) => void;
  loading: boolean;
  notifyEnabled: boolean;
  onToggleNotify: () => void;
}

const suggestions = [
  "Comment puis-je commencer à investir en bourse ?",
  "Quels sont les meilleurs moyens d'épargner pour la retraite ?",
  "Comment établir un budget mensuel efficace ?",
];

export default function ChatWindow({ messages, onSend, loading, notifyEnabled, onToggleNotify }: ChatWindowProps) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!listRef.current) return;
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, loading]);

  return (
    <section className="chat">
      <div className="chat__messages" ref={listRef}>
        {messages.length === 0 && (
          <div className="chat__empty">
            <div className="chat__empty-icon">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
              </svg>
            </div>
            <h2>Bonjour, comment puis-je vous aider ?</h2>
            <p>Je suis votre assistant financier personnel. Posez-moi vos questions.</p>
            <div className="chat__suggestions">
              {suggestions.map((s) => (
                <button key={s} className="chat__suggestion" type="button" onClick={() => onSend(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {loading && (
          <div className="chat__typing" aria-live="polite">
            <span className="chat__dot" />
            <span className="chat__dot" />
            <span className="chat__dot" />
          </div>
        )}
      </div>

      {loading && (
        <button
          className={`notify-bar ${notifyEnabled ? "notify-bar--active" : ""}`}
          onClick={onToggleNotify}
          style={{ marginBottom: 8 }}
        >
          <span className="notify-bar__icon">{notifyEnabled ? "🔔" : "🔕"}</span>
          {notifyEnabled
            ? "Notification activée — cliquer pour désactiver"
            : "M'avertir quand la réponse arrive"}
        </button>
      )}

      <InputBar onSend={onSend} loading={loading} />
    </section>
  );
}

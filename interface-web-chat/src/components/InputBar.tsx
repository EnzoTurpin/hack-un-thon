import React from "react";

interface InputBarProps {
  onSend: (message: string) => void;
  loading: boolean;
}

export default function InputBar({ onSend, loading }: InputBarProps) {
  const [input, setInput] = React.useState("");
  const ref = React.useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    if (!input.trim() || loading) return;
    onSend(input.trim());
    setInput("");
    if (ref.current) ref.current.style.height = "auto";
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 140) + "px";
  };

  return (
    <div className="composer">
      <div className="composer__box">
        <textarea
          ref={ref}
          className="composer__input"
          rows={1}
          value={input}
          disabled={loading}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder="Posez votre question…"
          aria-label="Message"
        />
        <button
          className="composer__button"
          onClick={handleSubmit}
          type="button"
          disabled={loading || !input.trim()}
          title="Envoyer"
          aria-label="Envoyer"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
          </svg>
        </button>
      </div>
      <p className="composer__hint">Entrée pour envoyer · Maj+Entrée pour nouvelle ligne</p>
    </div>
  );
}

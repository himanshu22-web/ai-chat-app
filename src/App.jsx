import { useState, useEffect, useRef } from "react";
import { sendChatMessage } from "./api/chat.js";
import MessageBubble from "./components/MessageBubble.jsx";
import TypingIndicator from "./components/TypingIndicator.jsx";
import ChatInput from "./components/ChatInput.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";

const WELCOME_MESSAGE = {
  role: "assistant",
  content: "Hey! I'm your AI assistant. Ask me anything to get started.",
  animate: false,
};

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [isWaiting, setIsWaiting] = useState(false);
  const [error, setError] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isWaiting]);

  const handleSend = async (text) => {
    const userMessage = { role: "user", content: text, animate: false };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setIsWaiting(true);
    setError(null);

    try {
      // Send full history (minus our local-only `animate` flag) for context
      const apiHistory = nextMessages.map(({ role, content }) => ({ role, content }));
      const reply = await sendChatMessage(apiHistory);
      setMessages((prev) => [...prev, { role: "assistant", content: reply, animate: true }]);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsWaiting(false);
    }
  };

  const handleClear = () => {
    setMessages([WELCOME_MESSAGE]);
    setError(null);
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">AI</div>
          <div>
            <h1>AI Chat</h1>
            <p>Powered by a free public text API</p>
          </div>
        </div>
        <div className="topbar-actions">
          <button className="clear-btn" onClick={handleClear}>
            Clear chat
          </button>
          <ThemeToggle theme={theme} onToggle={() => setTheme(theme === "dark" ? "light" : "dark")} />
        </div>
      </header>

      <main className="chat-scroll" ref={scrollRef}>
        <div className="chat-inner">
          {messages.map((m, i) => (
            <MessageBubble key={i} role={m.role} content={m.content} animate={m.animate} />
          ))}
          {isWaiting && <TypingIndicator />}
          {error && <div className="error-banner">{error}</div>}
        </div>
      </main>

      <footer className="composer">
        <div className="composer-inner">
          <ChatInput onSend={handleSend} disabled={isWaiting} />
          <p className="disclaimer">AI responses may be inaccurate. Verify important info.</p>
        </div>
      </footer>
    </div>
  );
}

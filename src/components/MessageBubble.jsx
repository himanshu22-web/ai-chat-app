import { useTypewriter } from "../hooks/useTypewriter.js";

export default function MessageBubble({ role, content, animate }) {
  const isUser = role === "user";
  const { text, isTyping } = useTypewriter(content, { active: animate });

  return (
    <div className={`msg-row ${isUser ? "msg-row-user" : "msg-row-assistant"}`}>
      {!isUser && <div className="avatar avatar-assistant">AI</div>}
      <div className={`bubble ${isUser ? "bubble-user" : "bubble-assistant"}`}>
        {text}
        {isTyping && <span className="cursor">▍</span>}
      </div>
      {isUser && <div className="avatar avatar-user">You</div>}
    </div>
  );
}

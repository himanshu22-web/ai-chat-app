export default function TypingIndicator() {
  return (
    <div className="msg-row msg-row-assistant">
      <div className="avatar avatar-assistant">AI</div>
      <div className="bubble bubble-assistant typing-indicator">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
      </div>
    </div>
  );
}

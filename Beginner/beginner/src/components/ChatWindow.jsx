import MessageBubble from "./MessageBubble";

export default function ChatWindow({ messages }) {
  return (
    <div className="space-y-3">
      {messages.map((msg, index) => (
        <MessageBubble
          key={index}
          text={msg.text}
          sender={msg.sender}
        />
      ))}
    </div>
  );
}

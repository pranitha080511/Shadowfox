export default function InputBox({ text, onType, onSend }) {
  return (
    <div className="flex p-3 gap-2 bg-gray-800">
      <input
        value={text}
        onChange={(e) => onType(e.target.value)}
        placeholder="Type a message..."
        className="flex-1 p-2 rounded bg-gray-700 text-white outline-none"
      />

      <button
        onClick={onSend}
        className="bg-blue-500 px-4 rounded text-white hover:bg-blue-600"
      >
        Send
      </button>
    </div>
  );
}

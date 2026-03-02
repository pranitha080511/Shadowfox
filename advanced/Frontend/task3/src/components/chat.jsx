import { useState } from "react";
import axios from "axios";

export default function Chat() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    const res = await axios.post("http://localhost:5000/chat", {
      message,
    });

    setChat([...chat, { user: message, bot: res.data.reply }]);
    setMessage("");
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="bg-gray-100 p-4 rounded-lg h-96 overflow-y-scroll">
        {chat.map((c, index) => (
          <div key={index} className="mb-3">
            <p className="text-blue-600 font-semibold">You: {c.user}</p>
            <p className="text-gray-800">AI: {c.bot}</p>
          </div>
        ))}
      </div>

      <div className="flex mt-4">
        <input
          className="flex-1 border p-2 rounded-l-lg"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white px-4 rounded-r-lg"
        >
          Send
        </button>
      </div>
    </div>
  );
}
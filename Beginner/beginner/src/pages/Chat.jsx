import ChatWindow from "../components/ChatWindow";
import InputBox from "../components/InputBox";
import SuggestionBar from "../components/SuggestionBar";
import { useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;

    setMessages((prev) => [...prev, { text, sender: "user" }]);
    setText("");
    setSuggestions([]);
  };

  const handleTyping = async (value) => {
    setText(value);

    const words = value.trim().split(" ");
    if (words.length < 2) {
      setSuggestions([]);
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: value }),
      });

      const data = await response.json();
      setSuggestions(data.predictions || []);
    } catch (error) {
      console.error("Error fetching predictions:", error);
    }
  };

  const handleSelectSuggestion = (word) => {
  let newText = text.trim();

  // Add space if needed
  if (newText.length > 0 && !newText.endsWith(" ")) {
    newText += " ";
  }

  newText += word + " ";

  setText(newText);
  setSuggestions([]);
};


  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto px-4 py-3">
        <ChatWindow messages={messages} />
      </div>

      <SuggestionBar
        suggestions={suggestions}
        onSelect={handleSelectSuggestion}
      />

      <InputBox
        text={text}
        onType={handleTyping}
        onSend={handleSend}
      />
    </div>
  );
}

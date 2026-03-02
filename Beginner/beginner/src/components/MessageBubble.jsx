import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function MessageBubble({ text, sender }) {
  const bubbleRef = useRef(null);

  useEffect(() => {
   gsap.fromTo(
  bubbleRef.current,
  { opacity: 0, y: 15 },
  { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
);

  }, []);

  return (
    <div
      ref={bubbleRef}
      className={`max-w-xs px-4 py-2 rounded-xl text-white
        ${sender === "user"
          ? "bg-blue-500 ml-auto"
          : "bg-gray-600"}`}
    >
      {text}
    </div>
  );
}

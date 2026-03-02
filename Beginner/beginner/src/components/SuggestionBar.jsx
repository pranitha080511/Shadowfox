export default function SuggestionBar({ suggestions, onSelect }) {
  if (!suggestions.length) return null;

  return (
    <div className="flex gap-2 p-2 bg-gray-800 border-t border-gray-700">
      {suggestions.map((word, i) => (
        <button
          key={i}
          onClick={() => onSelect(word)}
          className="px-3 py-1 rounded bg-gray-700 text-white hover:bg-gray-600"
        >
          {word}
        </button>
      ))}
    </div>
  );
}

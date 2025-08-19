import { useState } from "react";
import { FiSearch } from "react-icons/fi";

export default function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const askQuestion = async () => {
    if (!question) return;
    const res = await fetch("https://rag-askproglang.onrender.com/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    const data = await res.json();
    setAnswer(data.answer);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-black via-gray-900 to-black p-6 text-white">
      <h1 className="text-4xl font-bold text-center mb-12">
        Search <span className="text-purple-500">Programming Languages✨</span>
      </h1>

      <div className="flex w-full max-w-xl bg-gray-800 rounded-3xl shadow-lg p-1 ring-2 ring-purple-500 focus-within:ring-4 transition-all">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question"
          className="flex-grow bg-transparent text-white p-4 rounded-3xl outline-none placeholder-gray-400"
          onKeyDown={(e) => e.key === "Enter" && askQuestion()}
        />
        <button
          onClick={askQuestion}
          className="p-4 rounded-3xl bg-purple-500 hover:bg-purple-600 transition-all flex items-center justify-center"
        >
          <FiSearch className="text-white text-xl" />
        </button>
      </div>

      {answer && (
        <div className="mt-8 max-w-xl text-left bg-gray-900 p-6 rounded-xl shadow-md">
          <strong className="text-purple-400">Answer:</strong> {answer}
        </div>
      )}
    </div>
  );
}

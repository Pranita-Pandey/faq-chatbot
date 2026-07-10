import { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hello! I'm your Smart FAQ Assistant. Ask me anything about returns, refunds, delivery, payments, or support."
    }
  ]);

  const [loading, setLoading] = useState(false);
  const clearChat = () => {
  setMessages([
    {
      sender: "bot",
      text: "👋 Hello! I'm your Smart FAQ Assistant. Ask me anything about returns, refunds, delivery, payments, or support."
    }
  ]);
};

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendQuestion = async () => {
    if (!question.trim()) return;

    const userMessage = {
      sender: "user",
      text: question
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/chat", {
        question: question
      });

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: res.data.answer,
          confidence: res.data.confidence
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "❌ Unable to connect to the server."
        }
      ]);
    }

    setLoading(false);
    setQuestion("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      sendQuestion();
    }
  };

  return (
    <div className="container">

      <header>
  <h1>🤖 Smart FAQ Chatbot</h1>
  <p>Powered by FastAPI + NLP + React</p>

  <button className="clearBtn" onClick={clearChat}>
    🗑 Clear Chat
  </button>
</header>

      <div className="chatbox">

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender}`}
          >
            <div className="avatar">
              {msg.sender === "user" ? "👤" : "🤖"}
            </div>

            <div className="bubble">

              <p>{msg.text}</p>

              {msg.confidence !== undefined && (
                <small>
                  Confidence : {(msg.confidence * 100).toFixed(0)}%
                </small>
              )}

            </div>
          </div>
        ))}

        {loading && (
          <div className="message bot">
            <div className="avatar">🤖</div>

            <div className="bubble typing">
              Bot is typing...
            </div>
          </div>
        )}

        <div ref={chatEndRef}></div>

      </div>

      <div className="inputArea">

        <input
          type="text"
          placeholder="Ask your question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <button onClick={sendQuestion}>
          Send 🚀
        </button>

      </div>

    </div>
  );
}

export default App;
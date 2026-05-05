import { useState } from 'react';
import { Send } from 'lucide-react';
import ChatBubble from '../components/ChatBubble.jsx';
import { fetchJson } from '../lib/api.js';

const initialMessages = [
  { id: 1, text: 'Hi Rohith! Ask me anything about your career goals.', type: 'bot' }
];

export default function ChatbotPage() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), text: input, type: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setError('');

    try {
      const response = await fetchJson('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      });
      setMessages((prev) => [...prev, { id: Date.now() + 1, text: response.answer, type: 'bot' }]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10 lg:px-10">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-soft">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-indigo-600">AI Chatbot</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">Ask anything about your career...</h1>
            </div>
          </div>
          <div className="space-y-4 rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
            {messages.map((message) => (
              <ChatBubble key={message.id} text={message.text} type={message.type} />
            ))}
          </div>

          {error && <p className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

          <div className="mt-6 flex gap-3 rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about your career..."
              className="w-full bg-transparent px-4 py-3 outline-none text-slate-900"
            />
            <button
              type="button"
              onClick={handleSend}
              disabled={loading}
              className="inline-flex items-center justify-center rounded-3xl bg-indigo-600 px-5 py-3 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

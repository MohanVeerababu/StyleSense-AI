import React, { useState } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { stylistService } from '../../services/stylistService';

export const StyleChat = () => {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hello! I am your personal AI Fashion Stylist. Ask me anything about color harmony, occasion dressing, body silhouettes, or wardrobe pairing!',
      suggestions: ['What color pairs best with charcoal?', 'How to dress for a summer evening event?', 'Capsule wardrobe tips']
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = { sender: 'user', text: query };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await stylistService.chat(query);
      const botMsg = {
        sender: 'bot',
        text: res.response,
        suggestions: res.suggestions
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        { sender: 'bot', text: 'Apologies, I encountered a temporary connection glitch. Please ask again!' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card rounded-3xl p-6 border border-slate-200 dark:border-slate-800 flex flex-col h-[600px]">
      <div className="pb-4 mb-4 border-b border-slate-100 dark:border-slate-800 flex items-center space-x-3">
        <div className="w-9 h-9 rounded-xl bg-brand-500/10 text-brand-500 flex items-center justify-center">
          <Bot className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Fashion Concierge AI</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Live styling assistance & color theory</p>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs ${
                msg.sender === 'user' ? 'bg-slate-700' : 'bg-brand-600'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
            </div>

            <div
              className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-brand-600 text-white rounded-tr-none'
                  : 'bg-slate-100 dark:bg-dark-accent text-slate-900 dark:text-slate-100 rounded-tl-none border border-slate-200 dark:border-slate-800'
              }`}
            >
              <p>{msg.text}</p>

              {msg.suggestions && msg.suggestions.length > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-200/50 dark:border-slate-700/50 flex flex-wrap gap-2">
                  {msg.suggestions.map((sug, i) => (
                    <button
                      key={i}
                      onClick={() => sendMessage(sug)}
                      className="text-xs px-2.5 py-1 rounded-lg bg-white/50 dark:bg-slate-800/80 hover:bg-brand-500 hover:text-white text-brand-600 dark:text-brand-300 border border-brand-500/20 transition-colors"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-center space-x-2 text-xs text-slate-400 p-2">
            <Sparkles className="w-4 h-4 animate-spin text-brand-500" />
            <span>AI Stylist is pondering...</span>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center space-x-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask for fashion advice or pairing ideas..."
          className="flex-1 px-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-accent border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="p-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white shadow-glow transition-all disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};

export default StyleChat;

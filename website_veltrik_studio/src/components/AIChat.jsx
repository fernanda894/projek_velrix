import React, { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Terminal, X, Send, Trash2, KeyRound, Check } from 'lucide-react';
import { suggestedQuestions, aiWelcomeMessage } from '../data/faqData';
import {
  askVeltrixAI,
  getAIConfigStatus,
  setEphemeralCerebrasKey,
  clearEphemeralCerebrasKey,
} from '../services/cerebras';

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [showKeyConfig, setShowKeyConfig] = useState(false);
  const [tempKeyInput, setTempKeyInput] = useState('');
  const [aiStatus, setAiStatus] = useState(() => getAIConfigStatus());

  const [messages, setMessages] = useState([
    { id: 'welcome', role: 'assistant', content: aiWelcomeMessage, source: 'local' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = async (textToSend) => {
    const trimmed = String(textToSend || '').trim();
    if (!trimmed || isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsTyping(true);

    try {
      const reply = await askVeltrixAI(nextHistory);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          content: reply.content,
          source: reply.source,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleClear = () => {
    setMessages([
      { id: `welcome-${Date.now()}`, role: 'assistant', content: aiWelcomeMessage, source: 'local' },
    ]);
  };

  const handleSaveKey = (e) => {
    e.preventDefault();
    const status = setEphemeralCerebrasKey(tempKeyInput, true);
    setAiStatus(status);
    setTempKeyInput('');
    setShowKeyConfig(false);
  };

  const handleDisconnectKey = () => {
    const status = clearEphemeralCerebrasKey();
    setAiStatus(status);
    setTempKeyInput('');
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[85] flex flex-col items-end">
      {/* Terminal Panel */}
      <div
        role="dialog"
        aria-label="VELTRIX AI Studio Terminal"
        aria-hidden={!isOpen}
        className={`mb-3 w-[calc(100vw-2rem)] sm:w-[400px] max-h-[74vh] flex flex-col bg-[#0A0A0A] border border-white/15 shadow-[0_28px_90px_rgba(0,0,0,0.9)] transition-all duration-300 ease-expo origin-bottom-right ${
          isOpen
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 scale-95 translate-y-4 pointer-events-none hidden'
        }`}
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#101010]">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5F5F5]">
              VELTRIX AI
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#71717A]">
              // {aiStatus.externalEnabled ? 'CEREBRAS' : 'LOCAL'}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setShowKeyConfig((v) => !v)}
              title="Optional Cerebras API key (in-memory only)"
              aria-label="Configure optional Cerebras API key"
              className={`p-1.5 transition-colors ${
                showKeyConfig || aiStatus.externalEnabled
                  ? 'text-[#C4B5FD]'
                  : 'text-[#71717A] hover:text-[#F5F5F5]'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleClear}
              title="Clear conversation"
              aria-label="Clear conversation"
              className="p-1.5 text-[#71717A] hover:text-[#F5F5F5] transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close VELTRIX AI terminal"
              className="p-1.5 text-[#71717A] hover:text-[#F5F5F5] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Optional In-Memory Cerebras Key Config */}
        {showKeyConfig && (
          <div className="p-3.5 border-b border-white/10 bg-[#121212] space-y-2.5">
            <p className="font-mono text-[10px] leading-relaxed text-[#A1A1AA]">
              Optional Cerebras API mode (disabled by default). Keys entered here exist in memory for this tab only—never saved to localStorage.
            </p>
            {aiStatus.externalEnabled ? (
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#C4B5FD]">
                  <Check className="w-3.5 h-3.5" /> Temporary key active
                </span>
                <button
                  type="button"
                  onClick={handleDisconnectKey}
                  className="px-2.5 py-1 border border-white/15 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F5F5] hover:border-[#8B5CF6]"
                >
                  Clear Key
                </button>
              </div>
            ) : (
              <form onSubmit={handleSaveKey} className="flex gap-2">
                <input
                  type="password"
                  value={tempKeyInput}
                  onChange={(e) => setTempKeyInput(e.target.value)}
                  placeholder="csk-... (temporary session key)"
                  className="flex-1 bg-[#080808] border border-white/15 px-2.5 py-1.5 font-mono text-xs text-[#F5F5F5] placeholder:text-[#71717A] focus:outline-none focus:border-[#8B5CF6]"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-[#8B5CF6] text-[#F5F5F5] font-mono text-[10px] uppercase tracking-[0.14em] hover:bg-[#C4B5FD] hover:text-[#080808] transition-colors"
                >
                  Use
                </button>
              </form>
            )}
          </div>
        )}

        {/* Messages Feed */}
        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[230px] max-h-[42vh]"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#71717A] mb-1">
                {msg.role === 'user' ? 'YOU' : 'VELTRIX_AI'}
              </span>
              <div
                className={`max-w-[92%] px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed border ${
                  msg.role === 'user'
                    ? 'bg-[#8B5CF6]/15 border-[#8B5CF6]/40 text-[#F5F5F5]'
                    : 'bg-[#121212] border-white/10 text-[#E4E4E7]'
                }`}
              >
                <div className="prose prose-invert prose-xs max-w-none prose-p:my-1 prose-ul:my-1.5 prose-li:my-0.5 prose-strong:text-[#F5F5F5] prose-code:text-[#C4B5FD] prose-code:bg-white/5 prose-code:px-1 prose-code:py-0.5 prose-code:before:content-none prose-code:after:content-none">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex flex-col items-start">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#71717A] mb-1">
                VELTRIX_AI
              </span>
              <div className="px-3.5 py-2.5 bg-[#121212] border border-white/10 font-mono text-xs text-[#C4B5FD] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] animate-pulse" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] animate-pulse [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] animate-pulse [animation-delay:300ms]" />
              </div>
            </div>
          )}
          <div ref={scrollEndRef} />
        </div>

        {/* Suggested Prompts */}
        <div className="px-4 py-2.5 border-t border-white/10 bg-[#0D0D0D] flex flex-wrap gap-1.5">
          {suggestedQuestions.map((question) => (
            <button
              key={question}
              type="button"
              disabled={isTyping}
              onClick={() => sendMessage(question)}
              className="text-left px-2.5 py-1 border border-white/10 hover:border-[#8B5CF6] hover:text-[#F5F5F5] font-mono text-[10px] text-[#A1A1AA] transition-colors"
            >
              {question}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center border-t border-white/10 bg-[#080808]"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Veltrix Studio..."
            aria-label="Message VELTRIX AI"
            className="flex-1 bg-transparent px-4 py-3 font-mono text-xs text-[#F5F5F5] placeholder:text-[#71717A] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            aria-label="Send message"
            className="px-4 py-3 text-[#A1A1AA] hover:text-[#8B5CF6] disabled:opacity-30 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Minimal Floating Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close VELTRIX AI terminal' : 'Open VELTRIX AI terminal'}
        className="group flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#080808]/92 backdrop-blur-md border border-white/20 hover:border-[#8B5CF6] text-[#F5F5F5] shadow-[0_12px_40px_rgba(0,0,0,0.75)] transition-all duration-300"
      >
        <Terminal className="w-3.5 h-3.5 text-[#8B5CF6]" />
        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em]">
          {isOpen ? 'Close' : 'VELTRIX AI'}
        </span>
      </button>
    </div>
  );
}

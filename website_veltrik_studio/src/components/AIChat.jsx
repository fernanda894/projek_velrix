import React, { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { MessageSquare, X, Send, Trash2, KeyRound, Check } from 'lucide-react';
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
      {/* Editorial Concierge Drawer */}
      <div
        role="dialog"
        aria-label="Veltrix House Concierge"
        aria-hidden={!isOpen}
        className={`mb-3 w-[calc(100vw-2rem)] sm:w-[400px] max-h-[74vh] flex flex-col bg-[#0B0B0A] border border-[#F2EFE9]/15 shadow-[0_28px_80px_rgba(0,0,0,0.85)] transition-all duration-300 ease-expo origin-bottom-right ${
          isOpen
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 scale-95 translate-y-4 pointer-events-none hidden'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#F2EFE9]/10 bg-[#121210]">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E0522D]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#F2EFE9]">
              House Concierge
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#635F57]">
              // {aiStatus.externalEnabled ? 'LIVE' : 'INDEX'}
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
                  ? 'text-[#D6C7B2]'
                  : 'text-[#635F57] hover:text-[#F2EFE9]'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleClear}
              title="Clear conversation"
              aria-label="Clear conversation"
              className="p-1.5 text-[#635F57] hover:text-[#F2EFE9] transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close concierge drawer"
              className="p-1.5 text-[#635F57] hover:text-[#F2EFE9] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Optional In-Memory Cerebras Key Config */}
        {showKeyConfig && (
          <div className="p-3.5 border-b border-[#F2EFE9]/10 bg-[#121210] space-y-2.5">
            <p className="font-mono text-[10px] leading-relaxed text-[#9B968D]">
              Optional Cerebras API mode (disabled by default). Keys entered here exist in memory for this tab only—never saved to localStorage.
            </p>
            {aiStatus.externalEnabled ? (
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#D6C7B2]">
                  <Check className="w-3.5 h-3.5" /> Temporary key active
                </span>
                <button
                  type="button"
                  onClick={handleDisconnectKey}
                  className="px-2.5 py-1 border border-[#F2EFE9]/15 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F2EFE9] hover:border-[#E0522D]"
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
                  className="flex-1 bg-[#0B0B0A] border border-[#F2EFE9]/15 px-2.5 py-1.5 font-mono text-xs text-[#F2EFE9] placeholder:text-[#635F57] focus:outline-none focus:border-[#E0522D]"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-[#F2EFE9] text-[#0B0B0A] font-mono text-[10px] uppercase tracking-[0.14em] hover:bg-[#E0522D] hover:text-[#F2EFE9] transition-colors"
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
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#635F57] mb-1">
                {msg.role === 'user' ? 'YOU' : 'CONCIERGE'}
              </span>
              <div
                className={`max-w-[92%] px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed border ${
                  msg.role === 'user'
                    ? 'bg-[#1A1917] border-[#D6C7B2]/35 text-[#F2EFE9]'
                    : 'bg-[#121210] border-[#F2EFE9]/10 text-[#D8D3C8]'
                }`}
              >
                <div className="prose prose-invert prose-xs max-w-none prose-p:my-1 prose-ul:my-1.5 prose-li:my-0.5 prose-strong:text-[#F2EFE9] prose-code:text-[#D6C7B2] prose-code:bg-[#F2EFE9]/5 prose-code:px-1 prose-code:py-0.5 prose-code:before:content-none prose-code:after:content-none">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex flex-col items-start">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#635F57] mb-1">
                CONCIERGE
              </span>
              <div className="px-3.5 py-2.5 bg-[#121210] border border-[#F2EFE9]/10 font-mono text-xs text-[#D6C7B2] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E0522D] animate-pulse" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#E0522D] animate-pulse [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#E0522D] animate-pulse [animation-delay:300ms]" />
              </div>
            </div>
          )}
          <div ref={scrollEndRef} />
        </div>

        {/* Suggested Prompts */}
        <div className="px-4 py-2.5 border-t border-[#F2EFE9]/10 bg-[#121210] flex flex-wrap gap-1.5">
          {suggestedQuestions.map((question) => (
            <button
              key={question}
              type="button"
              disabled={isTyping}
              onClick={() => sendMessage(question)}
              className="text-left px-2.5 py-1 border border-[#F2EFE9]/10 hover:border-[#D6C7B2] hover:text-[#F2EFE9] font-mono text-[10px] text-[#9B968D] transition-colors"
            >
              {question}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center border-t border-[#F2EFE9]/10 bg-[#0B0B0A]"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Veltrix House..."
            aria-label="Message House Concierge"
            className="flex-1 bg-transparent px-4 py-3 font-mono text-xs text-[#F2EFE9] placeholder:text-[#635F57] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            aria-label="Send message"
            className="px-4 py-3 text-[#9B968D] hover:text-[#E0522D] disabled:opacity-30 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Restrained Architectural Concierge Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close House Concierge' : 'Open House Concierge'}
        className="group flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-2.5 bg-[#121210]/95 backdrop-blur-md border border-[#F2EFE9]/18 hover:border-[#D6C7B2] text-[#F2EFE9] shadow-[0_12px_36px_rgba(0,0,0,0.65)] transition-all duration-300"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#E0522D]" aria-hidden="true" />
        <MessageSquare className="w-3.5 h-3.5 text-[#D6C7B2]" />
        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em]">
          {isOpen ? 'Close' : 'Concierge'}
        </span>
      </button>
    </div>
  );
}

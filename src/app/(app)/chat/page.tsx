'use client';
import { useState, useRef, useEffect, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, Phone, X } from 'lucide-react';
import AvatarWidget from '@/components/AvatarWidget';
import { computeFinancialSnapshot } from '@/lib/calculations/financialSnapshot';
import { generateGeminiResponse } from '@/lib/calculations/geminiService';

const fmt = (n: number) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n);

interface ChatMsg {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const QUICK_PROMPTS = [
  "How's my portfolio?",
  "Analyze my spending",
  "Retirement plan",
  "Tax savings tips",
  "Goal progress",
  "What if markets crash?",
  "Emergency fund check",
];


export default function ChatPage() {
  const { personaData } = useApp();
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [showRMModal, setShowRMModal] = useState(false);
  const [avatarState, setAvatarState] = useState<'idle' | 'thinking' | 'speaking'>('idle');
  const chatHistoryRef = useRef<{ role: 'user' | 'model'; text: string }[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const snapshot = useMemo(() => personaData ? computeFinancialSnapshot(personaData) : null, [personaData]);

  useEffect(() => {
    if (snapshot && messages.length === 0) {
      setAvatarState('thinking');
      setIsThinking(true);
      generateGeminiResponse(
        `Greet ${snapshot.firstName} warmly and give a brief, personalized financial health summary. Highlight 1-2 key things they should focus on based on their data.`,
        snapshot,
        []
      ).then(response => {
        chatHistoryRef.current.push({ role: 'user', text: 'greeting' });
        chatHistoryRef.current.push({ role: 'model', text: response });
        setMessages([{ id: '1', role: 'assistant', text: response }]);
        setIsThinking(false);
        setAvatarState('speaking');
        setTimeout(() => setAvatarState('idle'), 3000);
      });
    }
  }, [snapshot]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  if (!snapshot || !personaData) return null;

  const handleSend = async (text: string) => {
    if (!text.trim() || isThinking) return;
    const userMsg: ChatMsg = { id: Date.now().toString(), role: 'user', text: text.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);
    setAvatarState('thinking');

    try {
      const response = await generateGeminiResponse(text, snapshot, chatHistoryRef.current);
      chatHistoryRef.current.push({ role: 'user', text: text.trim() });
      chatHistoryRef.current.push({ role: 'model', text: response });
      const aiMsg: ChatMsg = { id: (Date.now() + 1).toString(), role: 'assistant', text: response };
      setMessages(prev => [...prev, aiMsg]);
    } catch {
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', text: 'I apologize, I\'m having trouble connecting. Please try again.' }]);
    } finally {
      setIsThinking(false);
      setAvatarState('speaking');
      setTimeout(() => setAvatarState('idle'), 3000);
    }
  };

  return (
    <div className="chat-container">
      {/* Header */}
      <div className="chat-header">
        <div className="flex items-center gap-3">
          <AvatarWidget state={avatarState} size={44} />
          <div>
            <h3 className="text-sm font-semibold">Artha</h3>
            <span className="ai-badge"><Sparkles size={8} /> AI Wealth Advisor</span>
          </div>
        </div>
        <button className="btn-icon btn-ghost" onClick={() => setShowRMModal(true)} title="Talk to Relationship Manager">
          <Phone size={18} />
        </button>
      </div>

      {/* Avatar greeting area */}
      {messages.length <= 1 && (
        <motion.div
          className="chat-avatar-greeting"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <AvatarWidget state={avatarState} size={100} showLabel />
          <p className="text-xs text-muted" style={{ marginTop: 'var(--space-2)', textAlign: 'center', maxWidth: 280 }}>
            Thoughtful, data-driven, always learning. Ask me anything about your finances.
          </p>
        </motion.div>
      )}

      {/* Quick Prompts */}
      <div className="quick-prompts">
        {QUICK_PROMPTS.map((prompt) => (
          <button key={prompt} className="quick-prompt-chip" onClick={() => handleSend(prompt)}>
            {prompt}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="chat-messages">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              className={`chat-bubble ${msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-assistant'}`}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              {msg.role === 'assistant' && (
                <div className="chat-avatar-mini">
                  <AvatarWidget state="idle" size={24} />
                </div>
              )}
              <div className="chat-bubble-content">
                {msg.text.split('\n').map((line, i) => {
                  const boldLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                  return <p key={i} style={{ marginBottom: line ? 4 : 8 }} dangerouslySetInnerHTML={{ __html: boldLine || '&nbsp;' }} />;
                })}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isThinking && (
          <motion.div className="chat-bubble chat-bubble-assistant" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="chat-avatar-mini">
              <AvatarWidget state="thinking" size={24} />
            </div>
            <div className="thinking-dots">
              <div className="thinking-dot" />
              <div className="thinking-dot" />
              <div className="thinking-dot" />
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="chat-input-bar">
        <input
          className="chat-input"
          placeholder="Ask Artha about your finances..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
          disabled={isThinking}
        />
        <button className="chat-send-btn" onClick={() => handleSend(input)} disabled={!input.trim() || isThinking}>
          <Send size={18} />
        </button>
      </div>

      {/* RM Modal */}
      <AnimatePresence>
        {showRMModal && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setShowRMModal(false)}
          >
            <motion.div
              className="modal-content"
              initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Talk to a Relationship Manager</h3>
                <button className="btn-icon btn-ghost" onClick={() => setShowRMModal(false)}><X size={18} /></button>
              </div>
              <div className="card" style={{ padding: 'var(--space-4)', marginBottom: 'var(--space-4)', background: 'var(--neutral-50)' }}>
                <p className="text-xs font-semibold mb-2" style={{ color: 'var(--primary-600)' }}>Handoff Summary for RM</p>
                <p className="text-xs text-muted">
                  <strong>Customer:</strong> {personaData.customer.name} ({personaData.customer.segment})<br />
                  <strong>Net Worth:</strong> ₹{fmt(snapshot.netWorth)}<br />
                  <strong>Risk Profile:</strong> {snapshot.riskLevel}<br />
                  <strong>Active Goals:</strong> {snapshot.processedGoals.filter(g => !g.isAchieved).length}<br />
                  <strong>Wellness Score:</strong> {snapshot.wellnessScore.overall}/100<br />
                  <strong>Key Concern:</strong> {messages.length > 1 ? messages[messages.length - 2].text.substring(0, 80) + '...' : 'General advisory'}
                </p>
              </div>
              <p className="text-sm text-muted mb-4">
                Your dedicated RM will receive your financial summary and conversation context for a seamless handoff.
              </p>
              <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => { setShowRMModal(false); handleSend('I\'d like to talk to an RM about my portfolio'); }}>
                <Phone size={16} /> Request RM Callback
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

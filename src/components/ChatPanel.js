import { useState, useEffect, useRef } from 'react';
import { Send, User, Bot, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useGroq } from '@/hooks/useGroq';
import { motion, AnimatePresence } from 'framer-motion';

export default function ChatPanel() {
  const { chatMessages, addChatMessage, transcript, settings } = useApp();
  const { generateText } = useGroq();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages, isLoading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    addChatMessage('user', userMsg);
    setIsLoading(true);

    const fullContext = transcript.map(t => t.text).join(' ');
    const prompt = `Context: ${fullContext}\n\nUser Question: ${userMsg}`;
    
    const response = await generateText(prompt, settings.prompts.generalChat);
    if (response) {
      addChatMessage('assistant', response);
    }
    setIsLoading(false);
  };

  if (!isMounted) return <div className="flex flex-col h-full bg-surface" />;

  return (
    <div className="flex flex-col h-full bg-surface relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-tertiary/5 to-transparent pointer-events-none" />
      
      <div className="p-4 border-b border-outline-v glass sticky top-0 z-10 flex items-center justify-between backdrop-blur-2xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-tertiary/20 flex items-center justify-center border border-tertiary/40 glow-tertiary">
            <Bot size={18} />
          </div>
          <div>
            <h2 className="technical-readout">Neural Chat Assistant</h2>
            {isLoading && (
              <p className="text-[8px] text-tertiary animate-pulse font-mono tracking-widest uppercase">Processing Request...</p>
            )}
          </div>
        </div>
        <Sparkles size={16} className="text-tertiary/40 group-hover:text-tertiary transition-colors" />
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-5 space-y-6 scroll-smooth"
      >
        <AnimatePresence initial={false}>
          {chatMessages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-foreground/20 text-center p-8">
              <div className="w-16 h-16 rounded-full bg-surface-high border border-outline-v flex items-center justify-center mb-6 shadow-inner">
                <Bot size={32} />
              </div>
              <p className="text-xs uppercase tracking-[0.2em] font-bold mb-2">Interface Initialized</p>
              <p className="text-[11px] leading-relaxed max-w-[240px] opacity-60">
                Ask specific questions about the meeting or explore the AI-generated suggestions.
              </p>
            </div>
          ) : (
            chatMessages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-surface-highest border-outline-v' 
                    : 'bg-tertiary/20 border-tertiary/40 glow-tertiary'
                }`}>
                  {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                </div>
                <div className={`flex flex-col max-w-[85%] ${msg.role === 'user' ? 'items-end' : ''}`}>
                  <div className={`p-4 rounded-2xl text-[13px] leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-surface-high text-foreground rounded-tr-none border border-outline-v' 
                      : 'bg-surface-low text-foreground/90 border border-outline-v rounded-tl-none'
                  }`}>
                    {msg.content}
                  </div>
                  <span className="text-[9px] text-foreground/30 mt-2 font-mono tracking-tighter uppercase">
                    {msg.role} • {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </motion.div>
            ))
          )}
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3"
            >
              <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 bg-tertiary/10 border border-tertiary/30">
                <Bot size={14} className="text-tertiary animate-pulse" />
              </div>
              <div className="bg-surface-low border border-outline-v p-4 rounded-2xl rounded-tl-none">
                <div className="flex gap-1.5 Items-center">
                  <span className="w-1.5 h-1.5 bg-tertiary rounded-full animate-bounce [animation-duration:0.8s]" />
                  <span className="w-1.5 h-1.5 bg-tertiary rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 bg-tertiary rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.4s]" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-4 border-t border-outline-v bg-surface-low/50 backdrop-blur-sm">
        <form onSubmit={handleSend} className="relative group">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            suppressHydrationWarning={true}
            placeholder="Query the meeting intelligence..."
            className="w-full bg-surface-high border border-outline-v focus:border-tertiary focus:ring-1 focus:ring-tertiary/20 rounded-2xl pl-5 pr-14 py-4 text-sm transition-all focus:outline-none placeholder:text-foreground/20"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            suppressHydrationWarning={true}
            className="absolute right-2.5 top-2.5 bottom-2.5 aspect-square rounded-xl bg-tertiary text-background flex items-center justify-center hover:scale-105 active:scale-95 disabled:opacity-20 disabled:grayscale transition-all shadow-lg glow-tertiary"
          >
            <Send size={18} />
          </button>
        </form>
        <p className="text-[9px] text-center text-foreground/20 mt-3 technical-readout tracking-[0.3em]">
          Powered by Llama 3.3 70B • Groq High-Speed Inference
        </p>
      </div>
    </div>
  );
}

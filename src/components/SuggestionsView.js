import { RefreshCw, Sparkles, Zap } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useSuggestions } from '@/hooks/useSuggestions';
import { motion, AnimatePresence } from 'framer-motion';
import SuggestionCard from './SuggestionCard';

export default function SuggestionsView() {
  const { suggestions, isRecording } = useApp();
  const { refreshSuggestions } = useSuggestions();

  return (
    <div className="flex flex-col h-full bg-surface-low border-r border-outline-v relative overflow-hidden">
      <div className="p-4 border-b border-outline-v flex items-center justify-between sticky top-0 glass z-20 backdrop-blur-2xl">
        <div className="flex items-center gap-3">
            <div className="relative w-2 height-2">
                <div className="absolute inset-0 bg-secondary rounded-full animate-ping opacity-40" />
                <div className="relative w-2 h-2 bg-secondary rounded-full shadow-[0_0_8px_var(--secondary)]" />
            </div>
            <h2 className="technical-readout">Live Insights Engine</h2>
        </div>
        <button
          onClick={refreshSuggestions}
          disabled={!isRecording}
          suppressHydrationWarning={true}
          className="p-2 rounded-xl hover:bg-surface-high transition-all text-foreground/40 hover:text-secondary disabled:opacity-20 border border-transparent hover:border-outline-v group"
          title="Force refresh suggestions"
        >
          <RefreshCw size={16} className="group-active:rotate-180 transition-transform duration-500" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-8 scroll-smooth z-10">
        <AnimatePresence mode="popLayout">
          {suggestions.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="h-full flex flex-col items-center justify-center text-foreground/20 text-center p-8"
            >
              <div className="w-20 h-20 rounded-[2rem] bg-surface-high border-2 border-dashed border-outline-v flex items-center justify-center mb-8 rotate-12">
                <Sparkles size={40} className="text-secondary/30" />
              </div>
              <p className="text-xs uppercase tracking-[0.2em] font-bold mb-2">Neural Link Idle</p>
              <p className="text-[11px] leading-relaxed max-w-[220px] opacity-60">
                Insights will synchronize automatically as the conversation progresses.
              </p>
            </motion.div>
          ) : (
            suggestions.map((batch) => (
              <div key={batch.id} className="space-y-4">
                <div className="flex items-center gap-4">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent to-outline-v" />
                    <div className="px-3 py-1 rounded-full bg-surface-high border border-outline-v flex items-center gap-2">
                        <Zap size={10} className="text-secondary" />
                        <span className="text-[9px] text-secondary font-mono font-bold tracking-widest uppercase">
                            Analysis Cache @ {new Date(batch.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit' })}
                        </span>
                    </div>
                    <div className="h-px flex-1 bg-gradient-to-l from-transparent to-outline-v" />
                </div>
                <div className="grid gap-3">
                  {batch.items.map((item, i) => (
                    <SuggestionCard key={`${batch.id}-${i}`} item={item} index={i} />
                  ))}
                </div>
              </div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

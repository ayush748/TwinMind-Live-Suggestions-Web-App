import { useEffect, useRef } from 'react';
import { Mic, MicOff, Activity } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useAudio } from '@/hooks/useAudio';
import { motion, AnimatePresence } from 'framer-motion';

export default function TranscriptView() {
  const { transcript, isRecording } = useApp();
  const { startRecording, stopRecording } = useAudio();
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [transcript]);

  return (
    <div className="flex flex-col h-full border-r border-outline-v bg-surface relative">
      <div className="absolute top-0 right-0 p-2 pointer-events-none opacity-20">
        <Activity size={100} className="text-primary/10" />
      </div>

      <div className="p-4 border-b border-outline-v flex items-center justify-between sticky top-0 glass z-10 backdrop-blur-xl">
        <div className="flex flex-col">
          <h2 className="technical-readout">Live Transcript</h2>
          {isRecording && (
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
              <span className="text-[10px] text-red-500 font-bold tracking-widest uppercase">Recording</span>
            </div>
          )}
        </div>
        <button
          onClick={isRecording ? stopRecording : startRecording}
          suppressHydrationWarning={true}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
            isRecording 
              ? 'bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.1)]' 
              : 'bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 hover:border-primary/50'
          }`}
        >
          {isRecording ? (
            <>
              <Mic size={14} />
              <span>Stop Mic</span>
            </>
          ) : (
            <>
              <MicOff size={14} />
              <span>Start Mic</span>
            </>
          )}
        </button>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-5 space-y-5 scroll-smooth relative z-0"
      >
        <AnimatePresence initial={false}>
          {transcript.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-foreground/20 text-center p-8">
              <div className="w-16 h-16 rounded-3xl bg-surface-high border border-outline-v flex items-center justify-center mb-6">
                <Mic size={32} />
              </div>
              <p className="text-xs uppercase tracking-[0.2em] font-medium max-w-[200px] leading-relaxed">
                Waiting for audio input signal...
              </p>
            </div>
          ) : (
            transcript.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="group relative pl-4 border-l border-outline-v/50 hover:border-primary/40 transition-colors"
              >
                <div className="absolute -left-[4.5px] top-2 w-2 h-2 rounded-full bg-surface-high border border-outline-v group-hover:bg-primary transition-colors" />
                <p className="text-[9px] text-tertiary mb-1 font-mono tracking-tighter opacity-70">
                  {new Date(item.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </p>
                <p className="text-[13px] leading-relaxed text-foreground/80 group-hover:text-foreground transition-colors selection:bg-primary/30">
                  {item.text}
                </p>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

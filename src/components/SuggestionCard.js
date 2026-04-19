import { MessageSquare, HelpCircle, CheckCircle, Zap, Info, ChevronRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useGroq } from '@/hooks/useGroq';
import { motion } from 'framer-motion';

const iconMap = {
  'Question': <HelpCircle size={14} />,
  'Fact-Check': <CheckCircle size={14} />,
  'Action Item': <Zap size={14} />,
  'Talking Point': <MessageSquare size={14} />,
  'Clarification': <Info size={14} />,
};

export default function SuggestionCard({ item, index }) {
  const { addChatMessage, transcript, settings } = useApp();
  const { generateText } = useGroq();

  const handleClick = async () => {
    const userMessage = `Explore Suggestion: ${item.title}`;
    addChatMessage('user', userMessage);

    const fullContext = transcript.map(t => t.text).join(' ');
    const prompt = `Transcript: ${fullContext}\n\nSelected Suggestion: ${JSON.stringify(item)}`;
    
    const response = await generateText(prompt, settings.prompts.detailedAnswer);
    if (response) {
      addChatMessage('assistant', response);
    }
  };

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      suppressHydrationWarning={true}
      className="w-full text-left p-4 rounded-2xl glass-card group relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-[-4px] group-hover:translate-y-[4px]">
        <ChevronRight size={16} className="text-secondary" />
      </div>

      <div className="flex items-center gap-2 mb-3">
        <div className={`p-1.5 rounded-lg border flex items-center gap-2 transition-colors ${
            item.type === 'Action Item' ? 'bg-orange-500/10 border-orange-500/30 text-orange-400' :
            item.type === 'Question' ? 'bg-secondary/10 border-secondary/30 text-secondary' :
            'bg-tertiary/10 border-tertiary/30 text-tertiary'
        }`}>
          {iconMap[item.type] || <MessageSquare size={14} />}
          <span className="text-[9px] font-black uppercase tracking-widest">{item.type}</span>
        </div>
      </div>
      
      <h3 className="font-bold text-sm text-foreground/90 group-hover:text-foreground leading-snug mb-1">
        {item.title}
      </h3>
      <p className="text-[11px] text-foreground/40 leading-relaxed line-clamp-2 italic">
        "{item.preview}"
      </p>
    </motion.button>
  );
}

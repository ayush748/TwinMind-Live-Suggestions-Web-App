import { useState } from 'react';
import { X, Save, Key, FileText, Settings as SettingsIcon } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function SettingsModal({ isOpen, onClose }) {
  const { apiKey, updateApiKey, settings, updateSettings } = useApp();
  const [localKey, setLocalKey] = useState(apiKey);
  const [localSettings, setLocalSettings] = useState(settings);

  const handleSave = () => {
    updateApiKey(localKey);
    updateSettings(localSettings);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-2xl bg-surface border border-outline-v shadow-2xl rounded-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="p-4 border-b border-outline-v flex items-center justify-between bg-surface-low">
          <div className="flex items-center gap-2">
            <SettingsIcon size={18} className="text-primary" />
            <h2 className="technical-readout">System Settings</h2>
          </div>
          <button 
            onClick={onClose} 
            suppressHydrationWarning={true}
            className="p-1 hover:bg-surface-high rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* API Keys */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Key size={16} className="text-primary" />
              <label>GROQ API KEY</label>
            </div>
            <input
              type="password"
              value={localKey}
              onChange={(e) => setLocalKey(e.target.value)}
              suppressHydrationWarning={true}
              placeholder="gsk_..."
              className="w-full bg-surface-low border border-outline-v rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all"
            />
            <p className="text-[10px] text-foreground/40 italic">
              Your API key is saved locally in your browser and never sent to our servers.
            </p>
          </section>

          {/* Prompts */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-sm font-bold">
              <FileText size={16} className="text-primary" />
              <label>LLM SYSTEM PROMPTS</label>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-[10px] technical-readout text-foreground/50 block mb-2">Live Suggestions Prompt</label>
                <textarea
                  value={localSettings.prompts.liveSuggestions}
                  onChange={(e) => setLocalSettings({
                    ...localSettings, 
                    prompts: { ...localSettings.prompts, liveSuggestions: e.target.value } 
                  })}
                  suppressHydrationWarning={true}
                  className="w-full bg-surface-low border border-outline-v rounded-xl px-4 py-3 text-xs h-24 focus:outline-none focus:border-primary transition-all resize-none"
                />
              </div>

              <div>
                <label className="text-[10px] technical-readout text-foreground/50 block mb-2">Detailed Answer Prompt</label>
                <textarea
                  value={localSettings.prompts.detailedAnswer}
                  onChange={(e) => setLocalSettings({
                    ...localSettings, 
                    prompts: { ...localSettings.prompts, detailedAnswer: e.target.value } 
                  })}
                  suppressHydrationWarning={true}
                  className="w-full bg-surface-low border border-outline-v rounded-xl px-4 py-3 text-xs h-24 focus:outline-none focus:border-primary transition-all resize-none"
                />
              </div>
            </div>
          </section>

          {/* Other Settings */}
          <section className="space-y-4">
             <div>
                <label className="text-sm font-bold block mb-2">Context Window (Words)</label>
                <input
                  type="number"
                  value={localSettings.contextWindow}
                  onChange={(e) => setLocalSettings({ ...localSettings, contextWindow: parseInt(e.target.value) })}
                  suppressHydrationWarning={true}
                  className="w-32 bg-surface-low border border-outline-v rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary transition-all"
                />
              </div>
          </section>
        </div>

        <div className="p-4 border-t border-outline-v bg-surface-low flex justify-end gap-3">
          <button
            onClick={onClose}
            suppressHydrationWarning={true}
            className="px-6 py-2 rounded-xl text-sm font-medium hover:bg-surface-high transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            suppressHydrationWarning={true}
            className="px-6 py-2 rounded-xl bg-primary text-background text-sm font-bold flex items-center gap-2 hover:opacity-90 transition-all"
          >
            <Save size={16} />
            Save Changes
          </button>
        </div>
      </motion.div>
    </div>
  );
}

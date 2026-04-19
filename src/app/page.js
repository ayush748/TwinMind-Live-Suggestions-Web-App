"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import TranscriptView from "@/components/TranscriptView";
import SuggestionsView from "@/components/SuggestionsView";
import ChatPanel from "@/components/ChatPanel";
import SettingsModal from "@/components/SettingsModal";
import { useApp } from "@/context/AppContext";
import { Key } from "lucide-react";

export default function Home() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { apiKey } = useApp();

  // Redirect to settings if no API key
  useEffect(() => {
    if (!apiKey) {
      setIsSettingsOpen(true);
    }
  }, [apiKey]);

  return (
    <main className="h-screen flex flex-col bg-background text-foreground overflow-hidden">
      <Header onOpenSettings={() => setIsSettingsOpen(true)} />
      
      <div className="flex-1 grid grid-cols-12 overflow-hidden">
        {/* Column 1: Live Transcript (3/12) */}
        <section className="col-span-3 h-full overflow-hidden">
          <TranscriptView />
        </section>

        {/* Column 2: Live Suggestions (5/12) */}
        <section className="col-span-5 h-full overflow-hidden">
          <SuggestionsView />
        </section>

        {/* Column 3: Detailed Chat (4/12) */}
        <section className="col-span-4 h-full overflow-hidden">
          <ChatPanel />
        </section>
      </div>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />

      {/* API Key Warning Overlay (if key is missing) */}
      {!apiKey && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
            <div className="bg-red-500/20 border border-red-500/30 backdrop-blur-md px-6 py-3 rounded-2xl flex items-center gap-3 text-red-400">
                <Key size={18} className="animate-pulse" />
                <span className="text-sm font-bold tracking-tight">API KEY REQUIRED TO ACTIVATE COPIOT</span>
            </div>
        </div>
      )}
    </main>
  );
}

"use client";

import { createContext, useContext, useState, useEffect } from 'react';
import { DEFAULT_PROMPTS, DEFAULT_SETTINGS } from '@/lib/constants';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [apiKey, setApiKey] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState([]); // Array of { text, timestamp }
  const [suggestions, setSuggestions] = useState([]); // Array of { id, items: [{type, title, preview}], timestamp }
  const [chatMessages, setChatMessages] = useState([]); // Array of { role, content, timestamp }
  const [settings, setSettings] = useState({
    contextWindow: DEFAULT_SETTINGS.contextWindow,
    prompts: { ...DEFAULT_PROMPTS }
  });

  // Load API key and settings from localStorage
  useEffect(() => {
    const savedKey = localStorage.getItem('twinmind_api_key');
    if (savedKey) setApiKey(savedKey);

    const savedSettings = localStorage.getItem('twinmind_settings');
    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings));
      } catch (e) {
        console.error("Failed to parse settings", e);
      }
    }
  }, []);

  // Save API key
  const updateApiKey = (val) => {
    setApiKey(val);
    localStorage.setItem('twinmind_api_key', val);
  };

  // Save Settings
  const updateSettings = (newSettings) => {
    setSettings(newSettings);
    localStorage.setItem('twinmind_settings', JSON.stringify(newSettings));
  };

  const addTranscript = (text) => {
    if (!text.trim()) return;
    setTranscript(prev => [...prev, { text, timestamp: new Date() }]);
  };

  const addSuggestions = (items) => {
    setSuggestions(prev => [{ id: Date.now(), items, timestamp: new Date() }, ...prev]);
  };

  const addChatMessage = (role, content) => {
    setChatMessages(prev => [...prev, { role, content, timestamp: new Date() }]);
  };

  const exportSession = () => {
    const sessionData = {
      transcript,
      suggestions,
      chatMessages,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(sessionData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `twinmind-session-${new Date().getTime()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AppContext.Provider value={{
      apiKey, updateApiKey,
      isRecording, setIsRecording,
      transcript, addTranscript,
      suggestions, addSuggestions,
      chatMessages, addChatMessage,
      settings, updateSettings,
      exportSession
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);

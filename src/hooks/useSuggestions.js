import { useEffect, useCallback, useRef } from 'react';
import { useApp } from '@/context/AppContext';
import { useGroq } from './useGroq';

export const useSuggestions = () => {
  const { transcript, addSuggestions, settings, isRecording, apiKey } = useApp();
  const { generateText } = useGroq();
  const isFetchingRef = useRef(false);

  const fetchSuggestions = useCallback(async () => {
    // Requirements: Must have transcript content and API key
    if (transcript.length === 0) {
        console.log("Suggestions: Waiting for first transcript chunk...");
        return;
    }
    if (!apiKey) {
        console.warn("Suggestions: API Key missing.");
        return;
    }
    if (isFetchingRef.current) return;
    
    isFetchingRef.current = true;
    console.log("Suggestions: Fetching insights for", transcript.length, "segments...");
    
    const recentTranscript = transcript
      .slice(-15) 
      .map(t => t.text)
      .join(' ');

    const prompt = `LATEST TRANSCRIPT:\n"${recentTranscript}"`;
    
    try {
      const response = await generateText(prompt, settings.prompts.liveSuggestions);

      if (response) {
        // Hardened JSON extraction
        const jsonStartIndex = response.indexOf('[');
        const jsonEndIndex = response.lastIndexOf(']');
        
        if (jsonStartIndex !== -1 && jsonEndIndex !== -1) {
          let jsonStr = response.substring(jsonStartIndex, jsonEndIndex + 1);
          
          // Basic cleanup for common LLM JSON formatting errors (trailing commas)
          jsonStr = jsonStr.replace(/,\\s*]/g, ']');
          jsonStr = jsonStr.replace(/,\\s*}/g, '}');
          
          try {
            const items = JSON.parse(jsonStr);
            if (Array.isArray(items)) {
              console.log("Suggestions: Successfully parsed", items.length, "insights.");
              addSuggestions(items.slice(0, 3));
            }
          } catch (parseErr) {
            console.warn("Suggestions: Failed to parse JSON. LLM returned malformed string.", parseErr, "Raw str:", jsonStr);
          }
        } else {
          console.warn("Suggestions: LLM did not return a valid JSON array.", response);
        }
      }
    } catch (err) {
      console.warn("Suggestions: Error in generation/parsing:", err);
    } finally {
      isFetchingRef.current = false;
    }
  }, [transcript, addSuggestions, settings.prompts.liveSuggestions, apiKey, generateText]);

  // Automated polling every 5 seconds for testing
  useEffect(() => {
    let interval;
    if (isRecording) {
      // Initial trigger after first expected chunk (5s + 1s buffer)
      const initialDelay = setTimeout(() => {
          if (transcript.length > 0) fetchSuggestions();
      }, 6000); 
      
      interval = setInterval(() => {
        fetchSuggestions();
      }, 5000);
      
      return () => {
        clearTimeout(initialDelay);
        clearInterval(interval);
      };
    }
  }, [isRecording, transcript.length, fetchSuggestions]);

  return { refreshSuggestions: fetchSuggestions };
};

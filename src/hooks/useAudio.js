import { useState, useRef, useCallback } from 'react';
import { useApp } from '@/context/AppContext';
import { useGroq } from './useGroq';

export const useAudio = () => {
  const { addTranscript, setIsRecording } = useApp();
  const { transcribeAudio } = useGroq();
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const isRecordingRef = useRef(false);

  const startRecording = useCallback(async () => {
    if (isRecordingRef.current) return;
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      isRecordingRef.current = true;
      setIsRecording(true);
      
      const recordChunk = () => {
        if (!isRecordingRef.current) return;

        const mediaRecorder = new MediaRecorder(streamRef.current);
        mediaRecorderRef.current = mediaRecorder;
        let chunks = [];

        mediaRecorder.ondataavailable = (e) => {
          if (e.data.size > 0) chunks.push(e.data);
        };

        mediaRecorder.onstop = async () => {
          const blob = new Blob(chunks, { type: 'audio/m4a' });
          if (blob.size > 2000) { // Filter out silence/tiny blips
            transcribeAudio(blob).then(text => {
              if (text && text.trim().length > 2) addTranscript(text);
            });
          }
          
          // Immediately start next chunk if still recording
          if (isRecordingRef.current) {
            recordChunk();
          }
        };

        mediaRecorder.start();

        // 5 second window for testing
        setTimeout(() => {
          if (mediaRecorder.state === 'recording') {
            mediaRecorder.stop();
          }
        }, 5000);
      };

      recordChunk();

    } catch (err) {
      console.error("Microphone access denied:", err);
      isRecordingRef.current = false;
      setIsRecording(false);
    }
  }, [addTranscript, setIsRecording, transcribeAudio]);

  const stopRecording = useCallback(() => {
    isRecordingRef.current = false;
    setIsRecording(false);
    
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
    
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  }, [setIsRecording]);

  return { startRecording, stopRecording };
};

// src/hooks/useCoach.js
// Coach chat state plus backend selection and availability. Called once, in
// App, so the conversation survives tab switches and Practice can use it too.

import { useState, useCallback, useEffect } from "react";
import { COACH_SYSTEM_PROMPT } from "../data/examData";
import {
  sendToCoach,
  checkBackend,
  readStoredProvider,
  writeStoredProvider,
} from "../lib/coachClient";

const HISTORY_KEY = "coach.history";
const HISTORY_MAX = 10;

function readStoredHistory() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(HISTORY_KEY));
    return Array.isArray(parsed) ? parsed.slice(0, HISTORY_MAX) : [];
  } catch {
    return [];
  }
}

export function useCoach() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [provider, setProviderState] = useState(readStoredProvider);
  const [history, setHistory] = useState(readStoredHistory);
  const [backendStatus, setBackendStatus] = useState("checking"); // checking | ready | unavailable
  const [checkCount, setCheckCount] = useState(0);

  useEffect(() => {
    writeStoredProvider(provider);
  }, [provider]);

  useEffect(() => {
    let stale = false;
    checkBackend(provider).then((ready) => {
      if (!stale) setBackendStatus(ready ? "ready" : "unavailable");
    });
    return () => {
      stale = true;
    };
  }, [provider, checkCount]);

  useEffect(() => {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  const setProvider = useCallback((next) => {
    setProviderState(next);
    setError(null);
  }, []);

  const recheckBackend = useCallback(() => {
    setError(null);
    setCheckCount((n) => n + 1);
  }, []);

  const clearHistory = useCallback(() => setHistory([]), []);

  const sendMessage = useCallback(
    async (userText, { remember = true } = {}) => {
      const trimmed = userText.trim();
      if (!trimmed) return;

      if (remember) {
        setHistory((prev) => {
          const deduped = prev.filter((q) => q.text !== trimmed);
          return [{ text: trimmed, ts: Date.now() }, ...deduped].slice(0, HISTORY_MAX);
        });
      }

      const updatedMessages = [...messages, { role: "user", content: trimmed }];
      setMessages(updatedMessages);
      setIsLoading(true);
      setError(null);

      try {
        const assistantText = await sendToCoach({
          system: COACH_SYSTEM_PROMPT,
          messages: updatedMessages,
          provider,
        });
        setMessages([...updatedMessages, { role: "assistant", content: assistantText }]);
      } catch (err) {
        setError(err.message);
        setMessages(messages);
        setCheckCount((n) => n + 1);
      } finally {
        setIsLoading(false);
      }
    },
    [messages, provider]
  );

  const clearConversation = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearConversation,
    provider,
    setProvider,
    backendStatus,
    recheckBackend,
    history,
    clearHistory,
  };
}

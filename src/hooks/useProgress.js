// src/hooks/useProgress.js
// Log of submitted practice answers, persisted to localStorage.

import { useState, useCallback, useEffect } from "react";

const PROGRESS_KEY = "coach.progress";
const PROGRESS_MAX = 500;

function readStoredProgress() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(PROGRESS_KEY));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useProgress() {
  const [attempts, setAttempts] = useState(readStoredProgress); // oldest first

  useEffect(() => {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(attempts));
  }, [attempts]);

  const recordAttempt = useCallback((fn, correct) => {
    const attempt = { fn, correct, ts: Date.now() };
    setAttempts((prev) => [...prev, attempt].slice(-PROGRESS_MAX));
  }, []);

  const clearProgress = useCallback(() => setAttempts([]), []);

  return { attempts, recordAttempt, clearProgress };
}

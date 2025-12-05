// Simple state management for terminal
// Using React hooks pattern

import { useState, useEffect, useCallback } from 'react';

interface TerminalState {
  isOpen: boolean;
  history: string[];
}

// Global state
let globalState: TerminalState = {
  isOpen: false,
  history: [],
};

const listeners = new Set<() => void>();

const notifyListeners = () => {
  listeners.forEach(listener => listener());
};

// Actions
export const terminalActions = {
  toggle: () => {
    globalState = { ...globalState, isOpen: !globalState.isOpen };
    notifyListeners();
  },
  open: () => {
    globalState = { ...globalState, isOpen: true };
    notifyListeners();
  },
  close: () => {
    globalState = { ...globalState, isOpen: false };
    notifyListeners();
  },
  addToHistory: (command: string) => {
    globalState = { ...globalState, history: [...globalState.history, command] };
    notifyListeners();
  },
  clearHistory: () => {
    globalState = { ...globalState, history: [] };
    notifyListeners();
  },
};

// Hook for React components
export function useTerminalStore() {
  const [state, setState] = useState<TerminalState>(globalState);

  useEffect(() => {
    const listener = () => setState({ ...globalState });
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return {
    isOpen: state.isOpen,
    history: state.history,
    toggle: terminalActions.toggle,
    open: terminalActions.open,
    close: terminalActions.close,
    addToHistory: terminalActions.addToHistory,
    clearHistory: terminalActions.clearHistory,
  };
}

// For non-React usage
export const getTerminalState = () => globalState;

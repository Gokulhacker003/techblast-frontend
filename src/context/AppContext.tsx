import React, { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { AppState, Event, Sponsor, User } from '@/types';

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

type AppAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_FEEDBACK_ENABLED'; payload: boolean }
  | { type: 'ADD_EVENT'; payload: Event }
  | { type: 'DELETE_EVENT'; payload: string }
  | { type: 'SET_EVENTS'; payload: Event[] }
  | { type: 'SET_SPONSORS'; payload: Sponsor[] };


function loadEventsFromCache(): Event[] {
  try {
    const cached = localStorage.getItem('events');
    if (cached) return JSON.parse(cached);
  } catch { /* empty */ }
  return [];
}

function loadFeedbackStateFromCache(): boolean {
  try {
    const cached = localStorage.getItem('feedbackEnabled');
    if (cached) return JSON.parse(cached);
  } catch { /* empty */ }
  return false;
}

const initialState: AppState = {
  feedbackEnabled: loadFeedbackStateFromCache(),
  events: loadEventsFromCache(),
  sponsors: [],
  user: null,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

const appReducer = (state: AppState, action: AppAction): AppState => {
  let nextState = state;
  switch (action.type) {
    case 'SET_USER':
      nextState = { ...state, user: action.payload };
      break;
    case 'SET_FEEDBACK_ENABLED':
      nextState = { ...state, feedbackEnabled: action.payload };
      break;
    case 'ADD_EVENT':
      nextState = { ...state, events: [...state.events, action.payload] };
      break;
    case 'DELETE_EVENT':
      nextState = { ...state, events: state.events.filter(event => event.id !== action.payload) };
      break;
    case 'SET_EVENTS':
      nextState = { ...state, events: action.payload };
      break;
    case 'SET_SPONSORS':
      nextState = { ...state, sponsors: action.payload };
      break;
    default:
      nextState = state;
  }
  
  // Cache events after any change
  if (nextState.events !== state.events) {
    try {
      localStorage.setItem('events', JSON.stringify(nextState.events));
    } catch { /* empty */ }
  }
  
  // Cache feedback state after any change
  if (nextState.feedbackEnabled !== state.feedbackEnabled) {
    try {
      localStorage.setItem('feedbackEnabled', JSON.stringify(nextState.feedbackEnabled));
    } catch { /* empty */ }
  }
  
  return nextState;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

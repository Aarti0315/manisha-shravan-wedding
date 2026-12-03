import React, { createContext, useContext, useState, type ReactNode } from 'react';

interface AppState {
  guestName: string;
  setGuestName: (name: string) => void;
  hasInteracted: boolean;
  setHasInteracted: (v: boolean) => void;
  musicEnabled: boolean;
  setMusicEnabled: (v: boolean) => void;
}

const AppContext = createContext<AppState>({
  guestName: '',
  setGuestName: () => {},
  hasInteracted: false,
  setHasInteracted: () => {},
  musicEnabled: false,
  setMusicEnabled: () => {},
});

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [guestName, setGuestName] = useState('');
  const [hasInteracted, setHasInteracted] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(false);

  return (
    <AppContext.Provider value={{
      guestName, setGuestName,
      hasInteracted, setHasInteracted,
      musicEnabled, setMusicEnabled,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);

'use client';
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getPersonaData, type PersonaData } from '@/data/seed/personas';

interface AppContextType {
  currentPersonaId: string | null;
  personaData: PersonaData | null;
  selectPersona: (id: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AppContext = createContext<AppContextType>({
  currentPersonaId: null, personaData: null,
  selectPersona: () => {}, logout: () => {},
  isAuthenticated: false,
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentPersonaId, setCurrentPersonaId] = useState<string | null>(null);
  const [personaData, setPersonaData] = useState<PersonaData | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('arthasetu_persona');
    if (stored) {
      const data = getPersonaData(stored);
      if (data) { setCurrentPersonaId(stored); setPersonaData(data); }
    }
    setIsHydrated(true);
  }, []);

  const selectPersona = useCallback((id: string) => {
    const data = getPersonaData(id);
    if (data) {
      setCurrentPersonaId(id); setPersonaData(data);
      localStorage.setItem('arthasetu_persona', id);
    }
  }, []);

  const logout = useCallback(() => {
    setCurrentPersonaId(null); setPersonaData(null);
    localStorage.removeItem('arthasetu_persona');
  }, []);

  if (!isHydrated) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0A1628' }}>
        <div className="skeleton" style={{ width: 200, height: 30, borderRadius: 8 }} />
      </div>
    );
  }

  return (
    <AppContext.Provider value={{ currentPersonaId, personaData, selectPersona, logout, isAuthenticated: !!currentPersonaId }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);

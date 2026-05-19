import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from "react";
import api from "../services/api";

interface TicketContextValue {
  tickets: any[];
  refreshTickets: () => Promise<void>;
}
const TicketContext = createContext<TicketContextValue | null>(null);
export function TicketProvider({ children }: { children: ReactNode }) {
  const [tickets, setTickets] = useState<any[]>([]);
  const refreshTickets = useCallback(async () => {
    try {
      const res = await api.get('/Ticket/my');
      setTickets(res.data || []);
    } catch {}
  }, []);
  useEffect(() => { refreshTickets(); }, [refreshTickets]);
  return <TicketContext.Provider value={{ tickets, refreshTickets }}>{children}</TicketContext.Provider>;
}
export function useTickets() {
 const ctx = useContext(TicketContext);
 if (!ctx) throw new Error('useTickets must be used inside <TicketProvider>');
 return ctx;
}

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { seedOpportunities, type Opportunity } from '../../data/mock/network'
import { useAuth } from '../auth/AuthContext'

export const ME = 'me' // authorId of opportunities published by the logged-in account

// What this account changed: who it connected with and which opportunities it published.
// Saved in this browser only (prototype storage); a backend would replace the load/save lines.
interface Store { connections: string[]; mine: Opportunity[] }
interface Network {
  connections: Set<string>; opportunities: Opportunity[]
  connect: (id: string) => void; disconnect: (id: string) => void
  addOpportunity: (o: Omit<Opportunity, 'id' | 'authorId'>) => void
}
const Ctx = createContext<Network | null>(null)
export const useNetwork = () => { const c = useContext(Ctx); if (!c) throw new Error('useNetwork outside NetworkProvider'); return c }

export function NetworkProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const key = `cc-demo-network-${user?.email}`
  const [s, setS] = useState<Store>(() => { try { return { connections: [], mine: [], ...JSON.parse(localStorage.getItem(key) ?? '{}') } } catch { return { connections: [], mine: [] } } })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(s)) } catch { /* storage unavailable */ } }, [key, s])

  // Connecting is instant in this prototype: sample members cannot really accept or decline.
  const connect = (id: string) => setS((c) => (c.connections.includes(id) ? c : { ...c, connections: [...c.connections, id] }))
  const disconnect = (id: string) => setS((c) => ({ ...c, connections: c.connections.filter((x) => x !== id) }))
  const addOpportunity: Network['addOpportunity'] = (o) => setS((c) => ({ ...c, mine: [{ ...o, id: `o${Date.now()}`, authorId: ME }, ...c.mine] }))

  return <Ctx.Provider value={{ connections: new Set(s.connections), opportunities: [...s.mine, ...seedOpportunities], connect, disconnect, addOpportunity }}>{children}</Ctx.Provider>
}

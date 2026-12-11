import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Role } from '../../data/onboarding'

// Everything we store about the logged-in person.
export interface Profile {
  name: string; email: string; role?: Role; headline: string; skills: string[]; spaces: string[]; onboarded: boolean
}
// What other files get from useAuth(): the user and the actions signUp, logIn, save, logOut.
interface Auth {
  user: Profile | null
  signUp: (name: string, email: string) => boolean
  logIn: (email: string) => boolean
  save: (patch: Partial<Profile>) => void
  logOut: () => void
}

/**
 * FRONT-END PROTOTYPE: accounts live in this browser's localStorage only.
 * No password is stored or checked and nothing is sent to a server.
 */
// localStorage keys: all demo accounts, and which email is currently logged in.
const ACCOUNTS = 'cc-demo-accounts'
const SESSION = 'cc-demo-session'
// Safely reads JSON from localStorage; returns a fallback if missing or broken.
const read = <T,>(k: string, fallback: T): T => { try { return JSON.parse(localStorage.getItem(k) ?? '') as T } catch { return fallback } }
// Safely writes JSON to localStorage; ignores errors if storage is blocked.
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* storage unavailable */ } }

// React context: lets any component read the login state without passing props.
const Ctx = createContext<Auth | null>(null)
// Hook other files call to get the login state. Must be used inside AuthProvider.
export const useAuth = () => { const c = useContext(Ctx); if (!c) throw new Error('useAuth outside AuthProvider'); return c }

// Holds the logged-in user in state and shares it with the whole app (wrapped in main.tsx).
export function AuthProvider({ children }: { children: ReactNode }) {
  // On first load, restore the saved session (if any) from localStorage.
  const [user, setUser] = useState<Profile | null>(() => {
    const email = read<string | null>(SESSION, null)
    return email ? read<Record<string, Profile>>(ACCOUNTS, {})[email] ?? null : null
  })
  // Saves a profile to the demo accounts list, marks it as the current session and updates state.
  const persist = useCallback((p: Profile) => {
    write(ACCOUNTS, { ...read<Record<string, Profile>>(ACCOUNTS, {}), [p.email]: p }); write(SESSION, p.email); setUser(p)
  }, [])
  // The functions exposed to the app. Note: no password is stored or checked (prototype).
  const value = useMemo<Auth>(() => ({
    user,
    // Refuses an email that already has an account, so an existing profile is never overwritten.
    signUp: (name, email) => { const e = email.toLowerCase(); if (read<Record<string, Profile>>(ACCOUNTS, {})[e]) return false; persist({ name, email: e, headline: '', skills: [], spaces: [], onboarded: false }); return true },
    logIn: (email) => { const p = read<Record<string, Profile>>(ACCOUNTS, {})[email.toLowerCase()]; if (!p) return false; persist(p); return true },
    save: (patch) => { if (user) persist({ ...user, ...patch }) },
    logOut: () => { try { localStorage.removeItem(SESSION) } catch { /* ignore */ } setUser(null) },
  }), [user, persist])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

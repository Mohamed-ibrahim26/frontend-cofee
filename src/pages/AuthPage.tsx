import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Button, Card, Input } from '../components/ui'
import { useAuth } from '../features/auth/AuthContext'

// Simple email format check.
const emailOk = (v: string) => /^\S+@\S+\.\S+$/.test(v)

// Sign-up and login form. `mode` chooses which one.
export default function AuthPage({ mode }: { mode: 'signup' | 'login' }) {
  const { user, signUp, logIn } = useAuth()
  const nav = useNavigate()
  const signup = mode === 'signup'
  // Form values.
  const [f, setF] = useState({ name: '', email: '', password: '' })
  // Validation messages per field.
  const [errs, setErrs] = useState<Record<string, string>>({})
  const [show, setShow] = useState(false)
  if (user) return <Navigate to={user.onboarded ? '/app' : '/onboarding'} replace />

  // Validates the form; on success signs up (and goes to onboarding) or logs in.
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (signup && f.name.trim().length < 2) next.name = 'enter your full name'
    if (!emailOk(f.email)) next.email = 'enter an email like name@company.com'
    if (f.password.length < 8) next.password = 'use at least 8 characters'
    if (!next.email && !signup && !logIn(f.email)) next.email = 'no demo account uses this email. Sign up first.'
    setErrs(next)
    if (Object.keys(next).length) return
    if (signup) {
      if (!signUp(f.name.trim(), f.email)) return setErrs({ email: 'an account with this email already exists. Use "Log in" below.' })
      nav('/onboarding')
    }
  }
  // Creates an onChange handler for one field.
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value })

  return (
    <section className="mx-auto max-w-md px-5 py-14">
      <h1 className="text-3xl font-semibold">{signup ? 'Join Coffee Corner' : 'Welcome back'}</h1>
      <p className="mt-2 text-muted">{signup ? 'Create your account, then set up your profile in a minute.' : 'Log in to pick up where you left off.'}</p>
      <Card className="mt-6 p-6">
        <form onSubmit={submit} noValidate className="space-y-4">
          {signup && <Input label="Full name" autoComplete="name" value={f.name} onChange={set('name')} error={errs.name} />}
          <Input label="Email" type="email" autoComplete="email" value={f.email} onChange={set('email')} error={errs.email} />
          <Input label="Password" type={show ? 'text' : 'password'} autoComplete={signup ? 'new-password' : 'current-password'} value={f.password} onChange={set('password')} error={errs.password} hint={signup ? 'At least 8 characters.' : undefined} />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /> Show password</label>
          <Button type="submit" size="lg" className="w-full">{signup ? 'Create account' : 'Log in'}</Button>
        </form>
      </Card>
      <p className="mt-4 text-sm text-muted">{signup ? 'Already a member? ' : 'New here? '}
        <Link className="font-medium text-primary underline" to={signup ? '/login' : '/signup'}>{signup ? 'Log in' : 'Create an account'}</Link></p>
      <p className="mt-6 rounded-control border border-border bg-surface p-3 text-xs text-muted">Prototype notice: accounts are saved only in this browser. Passwords are checked for length but never stored or sent anywhere.</p>
    </section>
  )
}

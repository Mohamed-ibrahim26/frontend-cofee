import { Component, type ErrorInfo, type ReactNode } from 'react'

// Catches unexpected errors anywhere below it and shows a recovery screen instead of a blank page.
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  // The details stay in the browser console for debugging.
  componentDidCatch(error: Error, info: ErrorInfo) { console.error('Unexpected error:', error, info.componentStack) }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" className="mx-auto max-w-md px-5 py-24 text-center">
        <h1 className="text-2xl font-semibold">Something went wrong</h1>
        <p className="mt-3 text-muted">The page hit an unexpected problem. Your saved account and posts are safe. Reload to try again.</p>
        <button type="button" className="mt-6 h-11 rounded-control bg-primary px-5 font-medium text-surface hover:bg-primary-strong" onClick={() => window.location.reload()}>Reload</button>
      </div>
    )
  }
}

# UNDERSTANDING_THE_CODE

## 1. How the app starts
`index.html` has an empty `<div id="root">` and loads `src/main.tsx`. That file tells React to draw the app inside the div.
From `src/main.tsx` (~line 15):
```tsx
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <Router>
      <AuthProvider><App /></AuthProvider>
    </Router>
    </ErrorBoundary>
  </StrictMode>,
)
```
The wrappers work like boxes inside boxes: `Router` knows the address, `AuthProvider` knows who is logged in, `App` decides which page to show.

## 2. Components
A component is a function that returns what to draw. Example, the smallest one:
From `src/components/ui/Card.tsx` (~line 4):
```tsx
export function Card({ className = '', ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`rounded-card border border-border bg-surface shadow-soft ${className}`} {...rest} />
}
```
Use it anywhere as `<Card className="p-5">...</Card>`. `className` holds Tailwind classes (styling words like `p-5` = padding).

## 3. Routing (pages)
From `src/App.tsx` (~line 32):
```tsx
    <Routes>
      <Route element={<MarketingLayout />}>
        <Route index element={<Landing />} />
        <Route path="signup" element={<AuthPage mode="signup" />} />
        <Route path="login" element={<AuthPage mode="login" />} />
        <Route path="onboarding" element={<Onboarding />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="app" element={<AppShell />}>
        <Route index element={<MainFeed />} />
        <Route path="spaces" element={<SpacesDiscovery />} />
        <Route path="spaces/:slug" element={<SpaceFeed />} />
```
Each `<Route path="..." element={<Page />}>` says "when the address is this, show that page". Routes inside another route (like `app`) are drawn inside its layout, at the `<Outlet />` in `AppShell.tsx`.

## 4. Styling
No separate CSS per page. Colours/fonts are defined once in `src/styles/index.css`:
From `src/styles/index.css` (~line 27):
```css
  --color-primary: var(--cc-coffee);
  /* Darker hover colour for primary buttons (Espresso). */
  --color-primary-strong: var(--cc-espresso);
  /* Accent colour for highlights, XP and secondary buttons (Caramel). */
```
Components use the names: `bg-primary` = background of the primary colour.

## 5. Reusable components
`Button`, `Card`, `Badge`, `Chip`, `Input`, `XPBar` live in `src/components/ui/`. Change one and every use changes.

## 6. State (data that changes)
`useState` remembers a value and redraws when it changes. Example from the landing demo:
From `src/features/landing/HeroDemo.tsx` (~line 11):
```tsx
  const [helpful, setHelpful] = useState(false)
```
`helpful` is the value, `setHelpful` changes it. Data needed by many pages is kept in a "context": `AuthContext` (who you are) and `FeedContext` (posts, replies, XP). Any component reads it with `useAuth()` or `useFeed()`.

## 7. Forms
A form keeps its values in state, checks them on submit, and shows messages. See `submit` in `src/pages/AuthPage.tsx`:
From `src/pages/AuthPage.tsx` (~line 22):
```tsx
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
```

## 8. User interactions
Buttons run a function with `onClick`. Example, the Helpful button in `PostCard.tsx`: `onClick={() => toggleHelpful(post.id)}` calls the function from `FeedContext`, which updates state, and the page redraws.

## 9. How data moves
Sample data (`src/data/...`) goes into `FeedContext` state, pages read it with `useFeed()`, and components such as `PostCard` receive one post as a prop. User actions call functions back in the context, which change the state. Accounts and XP are also saved in the browser (`localStorage`) so they survive a refresh; posts and replies are not.

## 10. Add a component
Create `src/components/ui/Tag.tsx`:
```tsx
export function Tag({ text }: { text: string }) { return <span className="text-sm text-muted">{text}</span> }
```
Export it from `src/components/ui/index.ts` and use `<Tag text="Hi" />`.

## 11. Add a page
Create `src/pages/About.tsx` (a function that returns JSX, exported as default), import it in `src/App.tsx`, add `<Route path="about" element={<About />} />` inside the public group, then add a link in `Header.tsx`'s `links`.

## 12. Edit safely
Make one small change, save, check the browser. If it breaks, undo. Text and colours are safe; changes in `AuthContext.tsx`, `FeedContext.tsx`, `main.tsx` and `App.tsx` can break many pages. Run `npm run build` before sharing: it reports type errors.

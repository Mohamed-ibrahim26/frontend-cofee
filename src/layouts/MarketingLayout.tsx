import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { SkipLink } from '../components/layout/SkipLink'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'

// Layout for public pages: skip link, Header, page content, Footer.
export default function MarketingLayout() {
  const { pathname, hash } = useLocation()
  // After each navigation, scroll to the #section in the URL or back to the top.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <Header />
      <main id="main" className="flex-1"><Outlet /></main>
      <Footer />
    </div>
  )
}

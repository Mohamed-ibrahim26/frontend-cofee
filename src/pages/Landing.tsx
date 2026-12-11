import { ButtonLink, Card } from '../components/ui'
import { useAuth } from '../features/auth/AuthContext'
import { HeroDemo } from '../features/landing/HeroDemo'
import { SpaceExplorer } from '../features/landing/SpaceExplorer'

// Public home page: hero, space explorer, XP vs Reputation explanation.
export default function Landing() {
  const { user } = useAuth()
  // Where the main button goes depending on login state.
  const home = user ? (user.onboarded ? '/app' : '/onboarding') : '/signup'
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[1.1fr_0.9fr] md:py-20">
        <div>
          <h1 className="text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">Brew ideas.<br />Build connections.</h1>
          <p className="mt-5 max-w-lg text-lg text-muted">
            A community where founders, investors, mentors and builders ask real questions, give useful answers and earn a reputation for it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to={home} size="lg">{user ? (user.onboarded ? 'Open Coffee Corner' : 'Finish setup') : 'Join Coffee Corner'}</ButtonLink>
            <ButtonLink to="#spaces" size="lg" variant="ghost">Explore Coffee Spaces</ButtonLink>
          </div>
        </div>
        <HeroDemo />
      </section>

      <section id="spaces" className="border-y border-border bg-surface/60">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
          <h2 className="text-3xl font-semibold">Six spaces, six conversations</h2>
          <p className="mt-3 max-w-xl text-muted">Pick the room that fits your question. Each one has its own people, topics and feed.</p>
          <div className="mt-8"><SpaceExplorer /></div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <h2 className="text-3xl font-semibold">Reward the help, not the noise</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Card className="p-6">
            <h3 className="text-xl font-semibold">XP</h3>
            <p className="mt-2 text-muted">Points for useful actions, like a helpful answer or accepted advice. XP moves you through levels and quests.</p>
          </Card>
          <Card className="p-6">
            <h3 className="text-xl font-semibold">Reputation</h3>
            <p className="mt-2 text-muted">A separate signal of how much the community trusts your contributions. It can't be earned by posting more.</p>
          </Card>
        </div>
      </section>
    </>
  )
}

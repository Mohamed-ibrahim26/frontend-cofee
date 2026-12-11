import { ProgressBar } from './ProgressBar'

interface XPBarProps { level: number; xp: number; nextLevelXp: number }

// Progress toward the next level: the level and XP text above a ProgressBar.
export function XPBar({ level, xp, nextLevelXp }: XPBarProps) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between text-sm">
        <span className="font-heading font-semibold">Level {level}</span>
        <span className="text-muted">{xp} / {nextLevelXp} XP</span>
      </div>
      <ProgressBar value={xp} max={nextLevelXp} label={`Progress to level ${level + 1}`} />
    </div>
  )
}

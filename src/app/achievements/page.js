import { Card } from "../../components/Card";
import { Trophy, Star, Zap, Flame, Crown } from "lucide-react";

export default function AchievementsPage() {
  const BADGES = [
    { title: "Fast Learner", desc: "Completed 3 lessons in one day.", icon: <Zap size={32} color="#fbbf24" />, active: true },
    { title: "7-Day Streak", desc: "Learned for 7 consecutive days.", icon: <Flame size={32} color="#ef4444" />, active: true },
    { title: "AI Pioneer", desc: "Finished the AI Basics course.", icon: <Star size={32} color="#6366f1" />, active: true },
    { title: "Master Coder", desc: "Completed all Python coding challenges.", icon: <Crown size={32} color="#94a3b8" />, active: false }
  ];

  const LEADERBOARD = [
    { rank: 1, name: "Sarah J.", points: 1450, current: false },
    { rank: 2, name: "Student (You)", points: 1320, current: true },
    { rank: 3, name: "Mike R.", points: 1210, current: false },
    { rank: 4, name: "Emma W.", points: 980, current: false },
    { rank: 5, name: "David L.", points: 840, current: false }
  ];

  return (
    <div style={{ maxWidth: 1000, padding: "2rem" }}>
      <h1 style={{ fontSize: "2.5rem", fontWeight: 700, marginBottom: "0.5rem" }}>Achievements</h1>
      <p style={{ color: "var(--secondary)", marginBottom: "2rem" }}>Track your badges and see how you rank against other learners.</p>

      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        {/* Badges */}
        <div style={{ flex: 3, minWidth: 300 }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>My Badges</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1.5rem" }}>
            {BADGES.map((badge, idx) => (
              <Card key={idx} style={{ padding: "1.5rem", textAlign: "center", opacity: badge.active ? 1 : 0.5, filter: badge.active ? "none" : "grayscale(100%)" }}>
                <div style={{ width: 64, height: 64, margin: "0 auto 1rem", backgroundColor: badge.active ? "var(--sidebar-active)" : "var(--border)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {badge.icon}
                </div>
                <h3 style={{ fontSize: "1.125rem", fontWeight: 600, marginBottom: "0.5rem" }}>{badge.title}</h3>
                <p style={{ fontSize: "0.875rem", color: "var(--secondary)" }}>{badge.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div style={{ flex: 2, minWidth: 300 }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Leaderboard</h2>
          <Card style={{ padding: "1.5rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {LEADERBOARD.map((user, idx) => (
                <div key={idx} style={{ display: "flex", alignItems: "center", padding: "1rem", backgroundColor: user.current ? "var(--sidebar-active)" : "transparent", borderRadius: "var(--radius)", borderBottom: idx < LEADERBOARD.length - 1 ? "1px solid var(--border)" : "none" }}>
                  <div style={{ width: 30, fontWeight: 700, color: user.rank <= 3 ? "var(--warning)" : "var(--secondary)" }}>
                    #{user.rank}
                  </div>
                  <div style={{ flexGrow: 1, fontWeight: user.current ? 700 : 500 }}>
                    {user.name}
                  </div>
                  <div style={{ color: "var(--primary)", fontWeight: 600 }}>
                    {user.points} pts
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

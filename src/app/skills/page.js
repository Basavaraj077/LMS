import { Card } from "../../components/Card";
import { Code, Database, Cpu, Globe } from "lucide-react";

export default function SkillsPage() {
  const SKILLS = [
    { name: "Python", progress: 85, icon: <Code size={24} />, color: "var(--primary)" },
    { name: "Machine Learning", progress: 50, icon: <Cpu size={24} />, color: "var(--accent)" },
    { name: "Data Science (Pandas)", progress: 70, icon: <Database size={24} />, color: "var(--success)" },
    { name: "Natural Language Processing", progress: 30, icon: <Globe size={24} />, color: "var(--warning)" }
  ];

  return (
    <div style={{ maxWidth: 1000, padding: "2rem" }}>
      <h1 style={{ fontSize: "2.5rem", fontWeight: 700, marginBottom: "0.5rem" }}>My Skills</h1>
      <p style={{ color: "var(--secondary)", marginBottom: "2rem" }}>Track your proficiency across different technologies and domains.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
        {SKILLS.map((skill, idx) => (
          <Card key={idx} style={{ padding: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", backgroundColor: "var(--sidebar-active)", display: "flex", alignItems: "center", justifyContent: "center", color: skill.color }}>
                {skill.icon}
              </div>
              <div>
                <h3 style={{ fontSize: "1.125rem", fontWeight: 600 }}>{skill.name}</h3>
                <p style={{ fontSize: "0.875rem", color: "var(--secondary)" }}>Level: {skill.progress < 40 ? "Beginner" : skill.progress < 75 ? "Intermediate" : "Advanced"}</p>
              </div>
            </div>
            
            <div style={{ width: "100%", height: 8, backgroundColor: "var(--border)", borderRadius: 4, overflow: "hidden", marginBottom: "0.5rem" }}>
              <div style={{ width: `${skill.progress}%`, height: "100%", backgroundColor: skill.color, borderRadius: 4 }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem", color: "var(--secondary)" }}>
              <span>Proficiency</span>
              <span>{skill.progress}%</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

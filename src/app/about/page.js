import { Card } from "../../components/Card";
import { Info, Target, Users, BookOpen } from "lucide-react";

export default function AboutPage() {
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "2rem" }}>
      <h1 style={{ fontSize: "2.5rem", fontWeight: 700, marginBottom: "1rem" }}>About TechLearn</h1>
      <p style={{ fontSize: "1.125rem", color: "var(--secondary)", marginBottom: "2rem", lineHeight: 1.6 }}>
        TechLearn is a premium Learning Management System dedicated to simplifying complex technological concepts like Artificial Intelligence, Machine Learning, and Natural Language Processing.
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        <Card style={{ padding: "2rem" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Target color="var(--primary)" /> Our Mission
          </h2>
          <p style={{ color: "var(--foreground)", lineHeight: 1.6 }}>
            Our mission is to democratize tech education by breaking down advanced topics into easily digestible pieces. We believe in a structured approach: Concept → Explanation → Example → Practice.
          </p>
        </Card>

        <Card style={{ padding: "2rem" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Users color="var(--primary)" /> Who We Are
          </h2>
          <p style={{ color: "var(--foreground)", lineHeight: 1.6 }}>
            We're a team of passionate engineers, data scientists, and educators who want to make learning technology accessible and engaging for everyone, from beginners to advanced professionals.
          </p>
        </Card>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem" }}>
          <Card style={{ textAlign: "center", padding: "2rem" }}>
            <BookOpen size={48} color="var(--success)" style={{ margin: "0 auto 1rem" }} />
            <h3 style={{ fontSize: "2rem", fontWeight: 700 }}>50+</h3>
            <p style={{ color: "var(--secondary)" }}>Expert Courses</p>
          </Card>
          <Card style={{ textAlign: "center", padding: "2rem" }}>
            <Info size={48} color="var(--accent)" style={{ margin: "0 auto 1rem" }} />
            <h3 style={{ fontSize: "2rem", fontWeight: 700 }}>100k+</h3>
            <p style={{ color: "var(--secondary)" }}>Active Learners</p>
          </Card>
        </div>
      </div>
    </div>
  );
}

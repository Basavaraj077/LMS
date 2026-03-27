import { Card } from "../../components/Card";
import { Award, Download, CheckCircle } from "lucide-react";

export default function CertificationsPage() {
  const CERTS = [
    { title: "AI Basics for Everyone", date: "March 15, 2026", id: "CERT-2026-X1Y2", status: "completed" },
    { title: "Machine Learning with Python", date: "April 02, 2026", id: "CERT-2026-M4Z3", status: "completed" },
    { title: "Deep Learning & NLP", progress: "80%", status: "in-progress" }
  ];

  return (
    <div style={{ maxWidth: 1000, padding: "2rem" }}>
      <h1 style={{ fontSize: "2.5rem", fontWeight: 700, marginBottom: "0.5rem" }}>My Certifications</h1>
      <p style={{ color: "var(--secondary)", marginBottom: "2rem" }}>View and download certificates for completed courses.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "2rem" }}>
        {CERTS.map((cert, idx) => (
          <Card key={idx} style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.5rem", position: "relative", overflow: "hidden" }}>
            {cert.status === "completed" && (
              <div style={{ position: "absolute", top: -20, right: -20, opacity: 0.05 }}>
                <Award size={150} />
              </div>
            )}
            
            <div style={{ zIndex: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                {cert.status === "completed" ? <CheckCircle color="var(--success)" size={28} /> : <Award color="var(--secondary)" size={28} />}
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700 }}>{cert.title}</h3>
              </div>
              
              {cert.status === "completed" ? (
                <>
                  <p style={{ color: "var(--secondary)", fontSize: "0.875rem", marginBottom: "0.5rem" }}>Issued: {cert.date}</p>
                  <p style={{ color: "var(--secondary)", fontSize: "0.875rem", fontFamily: "var(--font-mono)" }}>Credential ID: {cert.id}</p>
                  
                  <button style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", width: "100%", padding: "0.75rem", backgroundColor: "var(--primary)", color: "white", border: "none", borderRadius: "var(--radius)", cursor: "pointer", fontWeight: 600, marginTop: "1.5rem" }}>
                    <Download size={18} /> Download PDF
                  </button>
                </>
              ) : (
                <>
                  <p style={{ color: "var(--secondary)", fontSize: "0.875rem", marginBottom: "1rem" }}>Complete the course to unlock your certificate.</p>
                  <div style={{ width: "100%", height: 8, backgroundColor: "var(--border)", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ width: cert.progress, height: "100%", backgroundColor: "var(--primary)", borderRadius: 4 }} />
                  </div>
                  <p style={{ fontSize: "0.875rem", textAlign: "right", marginTop: "0.5rem", color: "var(--secondary)" }}>{cert.progress} Complete</p>
                </>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

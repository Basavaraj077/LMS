"use client";

import { useState } from "react";
import { Card } from "../../components/Card";
import { Upload, CheckCircle } from "lucide-react";

export default function ProjectsPage() {
  const [fileUrl, setFileUrl] = useState("");

  const PROJECTS = [
    { title: "Spam Detection System", description: "Build a Naive Bayes classifier to filter out spam emails using NLTK.", status: "completed" },
    { title: "AI Chatbot", description: "Create a conversational agent using Hugging Face Transformers.", status: "in-progress" },
    { title: "Language Translation Tool", description: "Develop an English-to-French translator using sequence-to-sequence models.", status: "not-started" }
  ];

  return (
    <div style={{ maxWidth: 1000, padding: "2rem" }}>
      <h1 style={{ fontSize: "2.5rem", fontWeight: 700, marginBottom: "0.5rem" }}>Hands-on Projects</h1>
      <p style={{ color: "var(--secondary)", marginBottom: "2rem" }}>Apply what you've learned by building real-world applications.</p>

      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        <div style={{ flex: 2, minWidth: 300, display: "flex", flexDirection: "column", gap: "1rem" }}>
          {PROJECTS.map((proj, idx) => (
            <Card key={idx} style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "0.5rem" }}>{proj.title}</h3>
                  <p style={{ color: "var(--secondary)", fontSize: "0.95rem" }}>{proj.description}</p>
                </div>
                {proj.status === "completed" && <CheckCircle color="var(--success)" size={28} />}
              </div>
              {proj.status !== "completed" ? (
                <button style={{ alignSelf: "flex-start", padding: "0.6rem 1.25rem", backgroundColor: "var(--primary)", color: "white", border: "none", borderRadius: "var(--radius)", cursor: "pointer", fontWeight: 500, transition: "background-color 0.2s" }}>
                  Start Project
                </button>
              ) : (
                <span style={{ color: "var(--success)", fontWeight: 600, fontSize: "0.875rem" }}>Grade: 98/100</span>
              )}
            </Card>
          ))}
        </div>

        <div style={{ flex: 1, minWidth: 300 }}>
          <Card style={{ padding: "1.5rem", position: "sticky", top: "100px" }}>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Upload size={20} color="var(--primary)" /> Submit Project
            </h3>
            <p style={{ color: "var(--secondary)", fontSize: "0.875rem", marginBottom: "1.5rem", lineHeight: 1.5 }}>
              Ready to submit your latest project? Paste your GitHub repository link below.
            </p>
            <input 
              type="text" 
              placeholder="https://github.com/..." 
              value={fileUrl}
              onChange={(e) => setFileUrl(e.target.value)}
              style={{ width: "100%", padding: "0.75rem", borderRadius: "var(--radius)", border: "1px solid var(--border)", marginBottom: "1rem", background: "transparent", color: "var(--foreground)" }}
            />
            <button 
              disabled={!fileUrl}
              style={{ width: "100%", padding: "0.75rem", backgroundColor: "var(--primary)", color: "white", border: "none", borderRadius: "var(--radius)", cursor: fileUrl ? "pointer" : "not-allowed", fontWeight: 600, opacity: fileUrl ? 1 : 0.5, transition: "background-color 0.2s" }}
            >
              Submit for Review
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
}

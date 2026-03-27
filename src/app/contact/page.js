"use client";

import { useState } from "react";
import { Card } from "../../components/Card";
import { Mail, Github, Linkedin, MessageSquare, Send } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Mock API call
    console.log("Form submitted with data:", formData);
    
    setTimeout(() => {
      setIsLoading(false);
      setSent(true);
      setFormData({ name: "", email: "", message: "" }); // Reset form
    }, 1000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "2rem" }}>
      <h1 style={{ fontSize: "2.5rem", fontWeight: 700, margin: "0 0 0.5rem 0", textAlign: "center" }}>Get in Touch</h1>
      <p style={{ color: "var(--secondary)", margin: "0 0 3rem 0", textAlign: "center" }}>Have questions, feedback, or need support? We're here to help.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
        {/* Contact Form */}
        <Card style={{ padding: "2rem" }}>
          <h2 style={{ fontSize: "1.5rem", margin: "0 0 1.5rem 0", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <MessageSquare color="var(--primary)" /> Send a Message
          </h2>
          {sent ? (
            <div style={{ textAlign: "center", padding: "2rem 0", color: "var(--success)" }}>
              <div style={{ width: 64, height: 64, backgroundColor: "rgba(16, 185, 129, 0.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem" }}>
                <Send size={32} />
              </div>
              <h3 style={{ fontSize: "1.25rem", margin: "0 0 0.5rem 0" }}>Message Sent!</h3>
              <p style={{ color: "var(--secondary)", margin: 0 }}>We'll get back to you within 24 hours.</p>
              <button onClick={() => setSent(false)} style={{ marginTop: "1.5rem", background: "none", border: "none", color: "var(--primary)", cursor: "pointer", textDecoration: "underline" }}>Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", fontWeight: 500 }}>Name</label>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" style={{ width: "100%", padding: "0.75rem", borderRadius: "var(--radius)", border: "1px solid var(--border)", background: "transparent", color: "var(--foreground)" }} />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", fontWeight: 500 }}>Email</label>
                <input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" style={{ width: "100%", padding: "0.75rem", borderRadius: "var(--radius)", border: "1px solid var(--border)", background: "transparent", color: "var(--foreground)" }} />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", fontWeight: 500 }}>Message</label>
                <textarea required rows={4} name="message" value={formData.message} onChange={handleChange} placeholder="How can we help you?" style={{ width: "100%", padding: "0.75rem", borderRadius: "var(--radius)", border: "1px solid var(--border)", background: "transparent", color: "var(--foreground)", resize: "vertical" }} />
              </div>
              <button disabled={isLoading} type="submit" style={{ width: "100%", padding: "0.75rem", backgroundColor: "var(--primary)", color: "white", border: "none", borderRadius: "var(--radius)", cursor: isLoading ? "not-allowed" : "pointer", fontWeight: 600, marginTop: "0.5rem", opacity: isLoading ? 0.7 : 1 }}>
                {isLoading ? "Sending..." : "Submit"}
              </button>
            </form>
          )}
        </Card>

        {/* Social Links */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <Card style={{ padding: "1.5rem" }}>
            <h3 style={{ fontSize: "1.125rem", margin: "0 0 1rem 0" }}>Direct Contact</h3>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", color: "var(--secondary)", margin: 0 }}>
              <Mail size={20} color="var(--primary)" /> support@techlearn.io
            </div>
          </Card>
          
          <Card style={{ padding: "1.5rem" }}>
            <h3 style={{ fontSize: "1.125rem", margin: "0 0 1rem 0" }}>Follow Us</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <a href="#" style={{ display: "flex", alignItems: "center", gap: "1rem", color: "var(--foreground)", textDecoration: "none" }}>
                <Github size={20} /> GitHub
              </a>
              <a href="#" style={{ display: "flex", alignItems: "center", gap: "1rem", color: "var(--foreground)", textDecoration: "none" }}>
                <Linkedin size={20} color="#0a66c2" /> LinkedIn
              </a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, ShieldCheck } from "lucide-react";
import { Card } from "../../components/Card";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock registration delay
    setTimeout(() => {
      setIsLoading(false);
      window.location.href = "/login?registered=true";
    }, 1500);
  };

  return (
    <div style={{
      minHeight: "calc(100vh - 120px)", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center",
      background: "radial-gradient(circle at top left, rgba(79, 70, 229, 0.05), transparent), radial-gradient(circle at bottom right, rgba(14, 165, 233, 0.05), transparent)"
    }}>
      <Card style={{ width: "100%", maxWidth: "480px", padding: "2.5rem" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ 
            width: "48px", 
            height: "48px", 
            backgroundColor: "rgba(79, 70, 229, 0.1)", 
            color: "var(--primary)", 
            borderRadius: "12px", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center",
            margin: "0 auto 1.5rem"
          }}>
            <ShieldCheck size={28} />
          </div>
          <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "0.5rem" }}>Create Account</h1>
          <p style={{ color: "var(--secondary)" }}>Join TechLearn and start mastering AI today</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", fontWeight: 500 }}>Full Name</label>
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", left: "0.875rem", top: "50%", transform: "translateY(-50%)", color: "var(--secondary)" }}>
                <User size={18} />
              </div>
              <input 
                required 
                type="text" 
                placeholder="John Doe" 
                style={{ 
                  width: "100%", 
                  padding: "0.75rem 1rem 0.75rem 2.75rem", 
                  borderRadius: "var(--radius)", 
                  border: "1px solid var(--border)", 
                  background: "transparent", 
                  color: "var(--foreground)",
                  outline: "none",
                  transition: "var(--transition)"
                }} 
              />
            </div>
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", fontWeight: 500 }}>Email Address</label>
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", left: "0.875rem", top: "50%", transform: "translateY(-50%)", color: "var(--secondary)" }}>
                <Mail size={18} />
              </div>
              <input 
                required 
                type="email" 
                placeholder="name@company.com" 
                style={{ 
                  width: "100%", 
                  padding: "0.75rem 1rem 0.75rem 2.75rem", 
                  borderRadius: "var(--radius)", 
                  border: "1px solid var(--border)", 
                  background: "transparent", 
                  color: "var(--foreground)",
                  outline: "none",
                  transition: "var(--transition)"
                }} 
              />
            </div>
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", fontWeight: 500 }}>Password</label>
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", left: "0.875rem", top: "50%", transform: "translateY(-50%)", color: "var(--secondary)" }}>
                <Lock size={18} />
              </div>
              <input 
                required 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••" 
                style={{ 
                  width: "100%", 
                  padding: "0.75rem 3rem 0.75rem 2.75rem", 
                  borderRadius: "var(--radius)", 
                  border: "1px solid var(--border)", 
                  background: "transparent", 
                  color: "var(--foreground)",
                  outline: "none",
                  transition: "var(--transition)"
                }} 
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                style={{ 
                  position: "absolute", 
                  right: "0.875rem", 
                  top: "50%", 
                  transform: "translateY(-50%)", 
                  background: "none", 
                  border: "none", 
                  color: "var(--secondary)", 
                  cursor: "pointer",
                  display: "flex"
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", marginTop: "0.5rem" }}>
            <input type="checkbox" id="terms" required style={{ marginTop: "0.25rem", cursor: "pointer" }} />
            <label htmlFor="terms" style={{ fontSize: "0.8125rem", color: "var(--secondary)", cursor: "pointer" }}>
              I agree to the <a href="#" style={{ color: "var(--primary)" }}>Terms of Service</a> and <a href="#" style={{ color: "var(--primary)" }}>Privacy Policy</a>
            </label>
          </div>

          <button 
            disabled={isLoading}
            type="submit" 
            style={{ 
              width: "100%", 
              padding: "0.875rem", 
              backgroundColor: "var(--primary)", 
              color: "white", 
              border: "none", 
              borderRadius: "var(--radius)", 
              cursor: isLoading ? "not-allowed" : "pointer", 
              fontWeight: 600, 
              marginTop: "0.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              transition: "var(--transition)",
              opacity: isLoading ? 0.7 : 1
            }}
          >
            {isLoading ? "Creating account..." : "Get Started"} 
            {!isLoading && <ArrowRight size={18} />}
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <p style={{ color: "var(--secondary)", fontSize: "0.875rem" }}>
            Already have an account? <Link href="/login" style={{ color: "var(--primary)", fontWeight: 600 }}>Sign In</Link>
          </p>
        </div>
      </Card>
    </div>
  );
}

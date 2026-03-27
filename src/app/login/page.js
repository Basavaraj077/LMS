"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { Card } from "../../components/Card";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock login delay
    setTimeout(() => {
      setIsLoading(false);
      window.location.href = "/dashboard";
    }, 1500);
  };

  return (
    <div style={{
      minHeight: "calc(100vh - 120px)", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center",
      background: "radial-gradient(circle at top right, rgba(79, 70, 229, 0.05), transparent), radial-gradient(circle at bottom left, rgba(14, 165, 233, 0.05), transparent)"
    }}>
      <Card style={{ width: "100%", maxWidth: "420px", padding: "2.5rem" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "0.5rem" }}>Welcome Back</h1>
          <p style={{ color: "var(--secondary)" }}>Please enter your details to sign in</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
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
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
              <label style={{ fontSize: "0.875rem", fontWeight: 500 }}>Password</label>
              <a href="#" style={{ fontSize: "0.75rem", color: "var(--primary)", fontWeight: 500 }}>Forgot password?</a>
            </div>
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

          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <input type="checkbox" id="remember" style={{ cursor: "pointer" }} />
            <label htmlFor="remember" style={{ fontSize: "0.875rem", color: "var(--secondary)", cursor: "pointer" }}>Remember me</label>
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
            {isLoading ? "Signing in..." : "Sign In"} 
            {!isLoading && <ArrowRight size={18} />}
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <p style={{ color: "var(--secondary)", fontSize: "0.875rem" }}>
            Don't have an account? <Link href="/register" style={{ color: "var(--primary)", fontWeight: 600 }}>Create an account</Link>
          </p>
        </div>
      </Card>
    </div>
  );
}

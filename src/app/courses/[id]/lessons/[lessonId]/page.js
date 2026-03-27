"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Lightbulb, Image as ImageIcon, CheckSquare, MessageSquare, Save } from "lucide-react";
import { Card } from "../../../../../components/Card";
import styles from "./page.module.css";

export default function LessonPage() {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [notes, setNotes] = useState("");

  const handleCheckAnswer = () => {
    if (selectedOption === 1) setIsCorrect(true);
    else setIsCorrect(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.mainContent}>
        <div style={{ marginBottom: "2rem" }}>
          <Link href={`/courses/ai-basics`} style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "var(--secondary)", textDecoration: "none", marginBottom: "1rem" }}>
            <ArrowLeft size={16} /> Back to Course
          </Link>
          <h1 style={{ fontSize: "2.5rem", fontWeight: 700, marginBottom: "0.5rem", color: "var(--foreground)" }}>3. How Neural Networks Work</h1>
          <p style={{ color: "var(--secondary)" }}>Lesson duration: 30 minutes</p>
        </div>

        {/* 1. Concept */}
        <section className={styles.lessonSection}>
          <h2 className={styles.sectionTitle}><BookOpen size={24} /> 1. Concept: The Artificial Neuron</h2>
          <div className={styles.sectionContent}>
            <p>
              Neural networks are computing systems inspired by the biological neural networks that constitute animal brains. 
              The fundamental building block is the artificial neuron (or perceptron).
            </p>
            <p style={{ marginTop: "1rem" }}>
              Each neuron receives inputs, multiplies them by a learned &quot;weight&quot;, adds a &quot;bias&quot;, and passes the result through an &quot;activation function&quot; to determine if it should &quot;fire&quot;.
            </p>
          </div>
        </section>

        {/* 2. Example */}
        <section className={styles.lessonSection}>
          <h2 className={styles.sectionTitle}><Lightbulb size={24} /> 2. Real-World Example</h2>
          <div className={styles.sectionContent}>
            <p>Imagine a simplified banking system trying to decide whether to approve a loan.</p>
            
            <div className={styles.exampleBox}>
              <h4 style={{ fontWeight: 600, marginBottom: "0.5rem", color: "var(--foreground)" }}>Spam Detection Analogy</h4>
              <p>
                Inputs: Contains &quot;FREE&quot; (weight: high), Contains &quot;Urgent&quot; (weight: medium), Sender is known (weight: negative). 
                If the final calculated score crosses a threshold (the activation function), the email is classified as spam.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Visual */}
        <section className={styles.lessonSection}>
          <h2 className={styles.sectionTitle}><ImageIcon size={24} /> 3. Visual Explanation</h2>
          <div className={styles.sectionContent}>
            <p>The network structure usually consists of an input layer, one or more hidden layers, and an output layer.</p>
            <div className={styles.visualBox}>
              [Interactive Diagram Placehoder: Drag weights to see output change]
            </div>
          </div>
        </section>

        {/* 4. Practice */}
        <section className={styles.lessonSection}>
          <h2 className={styles.sectionTitle}><CheckSquare size={24} /> 4. Practice Question</h2>
          <div className={styles.sectionContent}>
            <p className={styles.question}>What is the primary purpose of an activation function in a neural network?</p>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {[
                "To store data securely",
                "To introduce non-linearity so the network can learn complex patterns",
                "To speed up the hardware processing",
                "To reduce the number of neurons needed"
              ].map((text, idx) => (
                <button 
                  key={idx} 
                  className={`${styles.option} ${selectedOption === idx ? styles.selected : ""}`}
                  onClick={() => { setSelectedOption(idx); setIsCorrect(null); }}
                >
                  {text}
                </button>
              ))}
            </div>

            <button className={styles.checkBtn} onClick={handleCheckAnswer} disabled={selectedOption === null}>
              Check Answer
            </button>

            {isCorrect === true && <p style={{ color: "var(--success)", marginTop: "1.5rem", fontWeight: 600 }}>Correct! Non-linearity is key to modeling complex functions.</p>}
            {isCorrect === false && <p style={{ color: "var(--danger)", marginTop: "1.5rem", fontWeight: 600 }}>Incorrect. Try again!</p>}
          </div>
        </section>
      </div>

      <div className={styles.sidebar}>
        {/* Notes */}
        <Card>
          <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem", fontSize: "1.25rem", color: "var(--foreground)" }}>
            <Save size={20} color="var(--primary)" /> My Notes
          </h3>
          <textarea 
            className={styles.notesArea} 
            placeholder="Type your notes here... They will be saved automatically."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </Card>

        {/* AI Tutor */}
        <Card>
          <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem", fontSize: "1.25rem", color: "var(--foreground)" }}>
            <MessageSquare size={20} color="var(--accent)" /> AI Tutor
          </h3>
          <p style={{ color: "var(--secondary)", fontSize: "0.875rem", marginBottom: "1.5rem" }}>
            Stuck? Ask the AI chatbot for a simpler explanation or more examples.
          </p>
          <div className={styles.aiChatBox}>
            <div style={{ backgroundColor: "var(--sidebar-active)", padding: "1rem", borderRadius: "var(--radius)", fontSize: "0.875rem", color: "var(--foreground)", lineHeight: 1.5 }}>
              Hi! I can explain activation functions or weights if you need help!
            </div>
            <div className={styles.chatInput}>
              <input type="text" placeholder="Ask AI..." />
              <button>Send</button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

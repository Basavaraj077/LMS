"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, Star, Users, CheckCircle, PlayCircle, Lock, LayoutList } from "lucide-react";
import styles from "./page.module.css";
import React from "react";

const COURSE_DATA = {
  id: "ai-basics",
  title: "AI Basics for Everyone",
  description: "Understand the core concepts of Artificial Intelligence without the complex jargon. This course takes you from absolute beginner to understanding how modern AI systems, including LLMs, work under the hood.",
  difficulty: "Beginner",
  duration: "4 Weeks",
  rating: "4.9",
  students: "12,450",
  progress: 40,
  lessons: [
    {
      id: "lesson-1",
      title: "1. What is Artificial Intelligence?",
      description: "Concept -> Explanation -> Real-world application.",
      duration: "15 min",
      status: "completed"
    },
    {
      id: "lesson-2",
      title: "2. Machine Learning vs. Traditional Programming",
      description: "Understand the paradigm shift in how computers learn.",
      duration: "20 min",
      status: "completed"
    },
    {
      id: "lesson-3",
      title: "3. How Neural Networks Work",
      description: "A visual explanation of weights, biases, and activation.",
      duration: "30 min",
      status: "in-progress"
    },
    {
      id: "lesson-4",
      title: "4. Introduction to Generative AI",
      description: "How ChatGPT and DALL-E generate new content.",
      duration: "25 min",
      status: "locked"
    },
    {
      id: "lesson-5",
      title: "5. Practice: Training a simple model",
      description: "Hands-on practice question and interactive quiz.",
      duration: "45 min",
      status: "locked"
    }
  ]
};

export default function CourseDetail({ params }) {
  // Using React.use in Next.js 15 app router for params if needed, or just unwrapping.
  // Wait, Next.js 15 changed params to be async or promise based.
  // Since we're doing a mock frontend, let's just use the static DATA.

  const course = COURSE_DATA; // Mocked for [id]
  
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={`${styles.difficultyBadge} ${styles[course.difficulty.toLowerCase()]}`}>
            {course.difficulty}
          </span>
          <h1 className={styles.title}>{course.title}</h1>
          <p className={styles.description}>{course.description}</p>
          
          <div className={styles.meta}>
            <div className={styles.metaItem}>
              <Clock size={20} color="var(--primary)" />
              <span>{course.duration}</span>
            </div>
            <div className={styles.metaItem}>
              <Star size={20} fill="#fbbf24" color="#fbbf24" />
              <span>{course.rating} Rating</span>
            </div>
            <div className={styles.metaItem}>
              <Users size={20} color="var(--primary)" />
              <span>{course.students} Learners</span>
            </div>
          </div>
        </div>
      </div>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Your Progress</h2>
        <div className={styles.progressContainer}>
          <div className={styles.progressInfo}>
            <h4>{course.progress}%</h4>
            <p>Completed</p>
          </div>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${course.progress}%` }}></div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Course Syllabus</h2>
        <p style={{ color: "var(--secondary)", marginBottom: "1rem" }}>Structured as: Concept → Explanation → Example → Practice</p>
        
        <div className={styles.lessonList}>
          {course.lessons.map(lesson => {
            const isCompleted = lesson.status === "completed";
            const isLocked = lesson.status === "locked";
            
            return (
              <Link 
                key={lesson.id} 
                href={isLocked ? "#" : `/courses/${course.id}/lessons/${lesson.id}`}
                className={`${styles.lessonCard} ${isCompleted ? styles.completed : ""} ${isLocked ? styles.locked : ""}`}
              >
                <div className={styles.lessonIcon}>
                  {isCompleted ? <CheckCircle size={24} /> : isLocked ? <Lock size={24} /> : <PlayCircle size={24} />}
                </div>
                
                <div className={styles.lessonInfo}>
                  <h3 className={styles.lessonTitle}>{lesson.title}</h3>
                  <p className={styles.lessonDesc}>{lesson.description}</p>
                </div>
                
                <div className={styles.lessonDuration}>
                  <Clock size={16} />
                  {lesson.duration}
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

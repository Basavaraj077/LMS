import Link from "next/link";
import { ArrowRight, Star, Clock } from "lucide-react";
import { Card } from "../components/Card";
import styles from "./page.module.css";

const FEATURED_COURSES = [
  {
    id: "ai-basics",
    title: "AI Basics for Everyone",
    description: "Understand the core concepts of Artificial Intelligence without the complex jargon. Perfect starting point.",
    difficulty: "Beginner",
    duration: "4 Weeks",
    rating: "4.9",
  },
  {
    id: "ml-python",
    title: "Machine Learning with Python",
    description: "Build predictive models using scikit-learn and pandas. Practical, hands-on examples.",
    difficulty: "Intermediate",
    duration: "6 Weeks",
    rating: "4.8",
  },
  {
    id: "nlp-deep-learning",
    title: "Deep Learning & NLP",
    description: "Master neural networks and process human language using modern Transformer models.",
    difficulty: "Advanced",
    duration: "8 Weeks",
    rating: "4.9",
  }
];

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Learn AI & Tech Step-by-Step</h1>
          <p className={styles.subtitle}>
            Master the most in-demand skills in Artificial Intelligence, Machine Learning, and Software Development with our structured, hands-on learning paths. Concept → Explanation → Example → Practice → Application.
          </p>
          <div className={styles.heroActions}>
            <Link href="/register" className={styles.primaryBtn}>
              Get Started <ArrowRight size={20} />
            </Link>
            <Link href="/login" className={styles.secondaryBtn}>
              Sign In
            </Link>
          </div>
          <div style={{ marginTop: "2rem" }}>
            <Link href="/courses" style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.9rem", textDecoration: "underline" }}>
              Or browse all courses directly
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className={styles.coursesSection}>
        <h2 className={styles.sectionTitle}>Featured Courses</h2>
        <div className={styles.grid}>
          {FEATURED_COURSES.map(course => (
            <Card key={course.id} className={styles.courseCard}>
              <div className={styles.courseHeader}>
                <span className={`${styles.difficultyBadge} ${styles[course.difficulty.toLowerCase()]}`}>
                  {course.difficulty}
                </span>
              </div>
              <h3 className={styles.courseTitle}>{course.title}</h3>
              <p className={styles.courseDesc}>{course.description}</p>
              
              <div className={styles.courseMeta}>
                <div className={styles.metaItem}>
                  <Clock size={16} />
                  {course.duration}
                </div>
                <div className={styles.metaItem}>
                  <Star size={16} fill="currentColor" color="#fbbf24" />
                  {course.rating}
                </div>
              </div>
              
              <Link href={`/courses/${course.id}`} className={styles.enrollBtn}>
                Enroll Now
              </Link>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

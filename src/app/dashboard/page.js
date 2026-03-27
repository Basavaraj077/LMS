import Link from "next/link";
import { BookOpen, CheckCircle, Clock, TrendingUp } from "lucide-react";
import { Card } from "../../components/Card";
import styles from "./page.module.css";

const ENROLLED_COURSES = [
  {
    id: "ai-basics",
    title: "AI Basics for Everyone",
    progress: 75,
    lastAccessed: "2 days ago",
    nextLesson: "Lesson 4: How Neural Networks Work"
  },
  {
    id: "ml-python",
    title: "Machine Learning with Python",
    progress: 30,
    lastAccessed: "Yesterday",
    nextLesson: "Lesson 2: Data Preprocessing with Pandas"
  }
];

export default function Dashboard() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Welcome back, Student!</h1>
        <p className={styles.subtitle}>Track your progress and continue learning.</p>
      </div>

      <div className={styles.statsGrid}>
        <Card className={styles.statCard}>
          <div className={styles.statIcon}>
            <BookOpen size={24} />
          </div>
          <div className={styles.statInfo}>
            <h3>4</h3>
            <p>Enrolled Courses</p>
          </div>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statIcon} style={{ color: "var(--success)" }}>
            <CheckCircle size={24} />
          </div>
          <div className={styles.statInfo}>
            <h3>12</h3>
            <p>Completed Lessons</p>
          </div>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statIcon} style={{ color: "var(--warning)" }}>
            <Clock size={24} />
          </div>
          <div className={styles.statInfo}>
            <h3>14h</h3>
            <p>Hours Learned</p>
          </div>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statIcon} style={{ color: "var(--accent)" }}>
            <TrendingUp size={24} />
          </div>
          <div className={styles.statInfo}>
            <h3>Top 5%</h3>
            <p>Skill Ranking</p>
          </div>
        </Card>
      </div>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Continue Learning</h2>
        <div className={styles.courseList}>
          {ENROLLED_COURSES.map(course => (
            <div key={course.id} className={styles.courseItem}>
              <div className={styles.courseInfo}>
                <h3 className={styles.courseTitle}>{course.title}</h3>
                <p style={{ color: "var(--secondary)", fontSize: "0.875rem", marginBottom: "0.5rem" }}>
                  Up next: {course.nextLesson}
                </p>
              </div>
              <div className={styles.progressContainer}>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{ width: `${course.progress}%` }}></div>
                </div>
                <div className={styles.progressText}>{course.progress}% Completed</div>
              </div>
              <Link href={`/courses/${course.id}`} className={styles.actionBtn}>
                Resume Lesson
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Smart Recommendations */}
      <section className={styles.section} style={{ marginTop: "1rem" }}>
        <h2 className={styles.sectionTitle}>Smart AI Recommendations</h2>
        <Card>
          <p style={{ color: "var(--secondary)", marginBottom: "1.5rem" }}>
            Based on your progress in Python, our AI recommends this learning path:
          </p>
          <div style={{ display: "flex", gap: "1.5rem", alignItems: "center", flexWrap: "wrap" }}>
            <div style={{ padding: "1.25rem", backgroundColor: "var(--sidebar-active)", borderRadius: "var(--radius)", flexGrow: 1 }}>
              <h4 style={{ fontWeight: 600, fontSize: "1.125rem", marginBottom: "0.5rem", color: "var(--foreground)" }}>
                Data Visualization with Matplotlib & Seaborn
              </h4>
              <p style={{ fontSize: "0.875rem", color: "var(--secondary)", display: "flex", gap: "1rem" }}>
                <span>Match: <strong style={{ color: "var(--success)" }}>95%</strong></span>
                <span>•</span>
                <span>Est. time: 2 Hours</span>
              </p>
            </div>
            <Link href="/courses/data-viz" className={styles.actionBtn} style={{ backgroundColor: "var(--success)" }}>
              Explore Course
            </Link>
          </div>
        </Card>
      </section>
    </div>
  );
}

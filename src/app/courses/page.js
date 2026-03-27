"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Star, Clock, Filter } from "lucide-react";
import { Card } from "../../components/Card";
import styles from "./page.module.css";

const ALL_COURSES = [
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
  },
  {
    id: "data-viz",
    title: "Data Visualization Mastery",
    description: "Learn Matplotlib, Seaborn, and Plotly to create stunning data visualizations.",
    difficulty: "Beginner",
    duration: "2 Weeks",
    rating: "4.7",
  },
  {
    id: "computer-vision",
    title: "Computer Vision with OpenCV",
    description: "Build robust image processing and facial recognition systems.",
    difficulty: "Advanced",
    duration: "5 Weeks",
    rating: "4.9",
  },
  {
    id: "gen-ai",
    title: "Generative AI Foundations",
    description: "Learn how LLMs work and build applications using the Hugging Face API.",
    difficulty: "Intermediate",
    duration: "4 Weeks",
    rating: "4.8",
  }
];

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredCourses = ALL_COURSES.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === "All" || course.difficulty === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Explore Courses</h1>
        <p className={styles.subtitle}>Discover structured learning paths designed to take you from concept to application.</p>
      </div>

      <div className={styles.controls}>
        <div className={styles.searchBar}>
          <Search size={20} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search for 'Machine Learning'..." 
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className={styles.filterPanel}>
          {["All", "Beginner", "Intermediate", "Advanced"].map(level => (
            <button 
              key={level}
              className={`${styles.filterBtn} ${filter === level ? styles.active : ""}`}
              onClick={() => setFilter(level)}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        {filteredCourses.length > 0 ? (
          filteredCourses.map(course => (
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
              
              <Link href={`/courses/${course.id}`} className={styles.detailBtn}>
                View Course Details
              </Link>
            </Card>
          ))
        ) : (
          <div className={styles.emptyState}>
            <h3>No courses found</h3>
            <p>Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { Menu, Search, Bell, Sun, Moon } from "lucide-react";
import styles from "./Topbar.module.css";
import { useTheme } from "./ThemeProvider";

export default function Topbar({ toggleSidebar }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={styles.topbar}>
      <button className={styles.menuBtn} onClick={toggleSidebar}>
        <Menu size={24} />
      </button>

      <div className={styles.search}>
        <Search size={20} className={styles.searchIcon} />
        <input type="text" placeholder="Search courses, skills, projects..." />
      </div>

      <div className={styles.actions}>
        <button className={styles.iconBtn} onClick={toggleTheme} aria-label="Toggle Theme">
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className={styles.iconBtn} aria-label="Notifications">
          <Bell size={20} />
        </button>
        <div className={styles.avatar}>S</div>
      </div>
    </header>
  );
}

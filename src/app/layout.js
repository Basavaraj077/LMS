import { ThemeProvider } from "../components/ThemeProvider";
import AppLayout from "../components/AppLayout";
import "./globals.css";

export const metadata = {
  title: "TechLearn LMS | Master AI & Tech Step-by-Step",
  description: "A comprehensive Learning Management System for learning Artificial Intelligence, Machine Learning, and tech skills.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <AppLayout>
            {children}
          </AppLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}

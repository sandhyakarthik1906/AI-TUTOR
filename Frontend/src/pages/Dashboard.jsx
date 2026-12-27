import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Dashboard.css";

function Dashboard() {
  const [quizScore, setQuizScore] = useState(0);
  const [completedLessons, setCompletedLessons] = useState(0)
  const [dailyStreak, setDailyStreak] = useState(0);
  const totalLessons = 50;
  const lessonProgress = Math.round( (completedLessons / totalLessons) * 100);
  const overallProgress = Math.round((lessonProgress + quizScore) / 2);
useEffect(() => {
  const savedScore = localStorage.getItem("quizScore");
  setQuizScore(Number(savedScore) || 0);

  const savedLessons = localStorage.getItem("completedLessons");
  const lessons = savedLessons ? JSON.parse(savedLessons) : [];
  setCompletedLessons(lessons.length);

  const today = new Date().toDateString();
  const lastVisit = localStorage.getItem("lastVisit");
  let streak = Number(localStorage.getItem("dailyStreak")) || 0;

  if (lastVisit !== today) {
    if (lastVisit) {
      const lastDate = new Date(lastVisit);
      const todayDate = new Date();

      const difference = Math.floor(
        (todayDate - lastDate) / (1000 * 60 * 60 * 24)
      );

      if (difference === 1) {
        streak += 1;
      } else {
        streak = 1;
      }
    } else {
      streak = 1;
    }

    localStorage.setItem("dailyStreak", streak);
    localStorage.setItem("lastVisit", today);
  }

  setDailyStreak(streak);
}, []);

  return (
    <div className="dashboard">
      
      <nav className="dashboard-nav">
       <Link to="/dashboard">🏠 Dashboard</Link>
       <Link to="/learn">📚 Learn</Link>
       <Link to="/ai-tutor">🤖 AI Tutor</Link>
       <Link to="/quiz">🧠 Quiz</Link>
       <Link to="/certification">🏆 Certification</Link>
      </nav>

      <div className="dashboard-header">
        <h1>AI-Tutor 🤖</h1>
        <p>Welcome back, Student! 👋</p>
      </div>

      <div className="stats">
        <div className="stat-card">
          <h3>Progress</h3>
          <p>{overallProgress}%</p>
        </div>

        <div className="stat-card">
          <h3>Lessons</h3>
          <p>{completedLessons}</p>
        </div>

        <div className="stat-card">
          <h3>Daily Streak</h3>
          <p>{dailyStreak} 🔥</p>
        </div>
      </div>

      <div className="courses">
        <h2>Choose Your Course 📚</h2>

        <div className="course-buttons">

          <Link to="/learn">
            <button>C</button>
          </Link>

          <Link to="/learn">
            <button>Java</button>
          </Link>

          <Link to="/learn">
            <button>Python</button>
          </Link>

          <Link to="/learn">
            <button>HTML</button>
          </Link>

          <Link to="/learn">
            <button>JavaScript</button>
          </Link>
<div className="overall-progress">
  <h2>Overall Progress 📈</h2>

  <p>
    Lessons Progress: <strong>{lessonProgress}%</strong>
  </p>

  <div className="progress-bar">
    <div
      className="progress-fill"
      style={{ width: `${lessonProgress}%` }}
    ></div>
  </div>
</div>

        </div>
        <div className="certification-link">
         <Link to="/certification">
          <button>🏆 View Certification</button>
         </Link>
        </div>
      </div>
      <div className="quick-actions">
        <h2>Quick Actions ⚡</h2>

      <div className="action-buttons">
    <Link to="/ai-tutor">
      <button>🤖 Ask AI Tutor</button>
    </Link>

    <Link to="/learn">
      <button>📚 Continue Learning</button>
    </Link>

    <Link to="/quiz">
      <button>🧠 Take Quiz</button>
    </Link>

    <Link to="/certification">
      <button>🏆 View Certificate</button>
    </Link>
  </div>
</div>

    </div>
  );
}

export default Dashboard;
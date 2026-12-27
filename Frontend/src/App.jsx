
import Certification from "./pages/Certification";
import QuizProgress from "./pages/QuizProgress";
import AITutor from "./pages/AITutor";
import LearnCoding from "./pages/LearnCoding";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

const pageOrder = [
  "/dashboard",
  "/learn",
  "/ai-tutor",
  "/quiz",
  "/certification"
];

function PageNavigation() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentIndex = pageOrder.indexOf(location.pathname);

  if (currentIndex === -1) return null;

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "20px",
      marginTop: "30px"
    }}>
      <button
        onClick={() => navigate(pageOrder[currentIndex - 1])}
        disabled={currentIndex === 0}
      >
        ← Previous
      </button>

      <button
        onClick={() => navigate(pageOrder[currentIndex + 1])}
        disabled={currentIndex === pageOrder.length - 1}
      >
        Next →
      </button>
    </div>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark-theme" : ""}>
      <BrowserRouter>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/learn" element={<LearnCoding />} />
          <Route path="/ai-tutor" element={<AITutor />} />
          <Route path="/quiz" element={<QuizProgress />} />
          <Route path="/certification" element={<Certification />} />
        </Routes>

        <PageNavigation />
      </BrowserRouter>
    </div>
  );
}

export default App;

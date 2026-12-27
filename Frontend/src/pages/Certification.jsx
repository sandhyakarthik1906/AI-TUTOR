import { useState, useEffect} from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import "./Certification.css";
import certificateTemplate from "../assets/certificate-template.png.png";

function Certification() {
 const downloadCertificate = async () => {
  const certificate = document.querySelector(".certificate-preview");

  const canvas = await html2canvas(certificate, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
  });

  const imageData = canvas.toDataURL("image/jpeg", 1.0);

  const pdf = new jsPDF("landscape", "mm", "a4");

  const pageWidth = 297;
  const pageHeight = 210;

  pdf.addImage(
    imageData,
    "JPEG",
    0,
    0,
    pageWidth,
    pageHeight
  );

  pdf.save("AI-Tutor-Certificate.pdf");
};

 

  const [studentName, setStudentName] = useState("");
  const [course, setCourse] = useState("");
  const [completedLessons, setCompletedLessons] = useState(0);
const [quizScore, setQuizScore] = useState(0);

useEffect(() => {
  const savedLessons = localStorage.getItem("completedLessons");
  const lessons = savedLessons ? JSON.parse(savedLessons) : [];

  setCompletedLessons(lessons.length);

  const savedScore = localStorage.getItem("quizScore");
  setQuizScore(Number(savedScore) || 0);
}, []);
  
  return (
    <div className="certification-page">
      <div className="certificate-form">
  <input
    type="text"
    placeholder="Enter your name"
    value={studentName}
    onChange={(e) => setStudentName(e.target.value)}
  />
  <select
  value={course}
  onChange={(e) => setCourse(e.target.value)}
>
  <option value="">Select Course</option>
  <option value="C Programming">C Programming</option>
  <option value="Java Programming">Java Programming</option>
  <option value="Python Programming">Python Programming</option>
  <option value="HTML">HTML</option>
  <option value="JavaScript">JavaScript</option>
</select>
</div>

      <h1>Certification 🏆</h1>

      <p>Complete your learning journey and earn your certificate.</p>

      <div className="certificate-card certificate-preview">
    <img
  src={certificateTemplate}
  alt="AI-Tutor Certificate"
  className="certificate-template"
/>
<p className="certificate-name">
  {studentName || ""}
</p>

<p className="certificate-course">
  {course || ""}
</p>

<p className="certificate-date">
  {new Date().toLocaleDateString()}
</p>

<p className="certificate-score">
  {quizScore}%
</p>
    
<p className="certificate-final-date">
  {new Date().toLocaleDateString()}
</p>  
      </div>
      <button
  className="download-certificate-button"
  onClick={downloadCertificate}
>
  📄 Download Certificate
</button>

    </div>
  );
}

export default Certification;
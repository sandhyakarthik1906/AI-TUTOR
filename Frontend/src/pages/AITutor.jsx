import { useState } from "react";
import "./AITutor.css";

function AITutor() {
  const [code, setCode] = useState("");
  const [explanation, setExplanation] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

 const explainCode = async () => {
  if (code.trim() === "") {
    setExplanation("Please enter some code first.");
    return;
  }
 
  try {
    setExplanation("🤖 AI is analyzing your code...");
    setIsAnalyzing(true);

    const response = await fetch("http://localhost:5000/api/explain", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ code })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    setExplanation(data.explanation);
  } catch (error) {
    setExplanation(`❌ ${error.message || "Unable to connect to the AI Tutor."}`);
    console.error(error);
  } finally {
    setIsAnalyzing(false);
  }
};

  return (
    <div className="ai-tutor-page">

      <h1>AI Code Tutor 🤖</h1>

      <p>
        Enter your code below and let the AI Tutor help you understand it.
      </p>

      <div className="code-box">

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste your code here..."
        />

        <button
          className="explain-button"
          onClick={explainCode}
          disabled={isAnalyzing}
        >
          {isAnalyzing ? "Analyzing..." : "Explain Code"}
        </button>

        <div className="explanation-box">
          <h2>AI Explanation 💡</h2>

          <p style={{ whiteSpace: "pre-line" }}>
            {explanation || "Your code explanation will appear here."}
          </p>
        </div>

      </div>

    </div>
  );
}

export default AITutor;
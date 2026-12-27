
import { useState, useEffect } from "react";
import "./QuizProgress.css";

const questionBank = {
  C: [
    ["What is C?", ["A database", "A programming language", "An operating system", "A browser"], "A programming language"],
    ["Which function is the starting point of a C program?", ["start()", "main()", "begin()", "run()"], "main()"],
    ["Which symbol ends a C statement?", [":", ".", ";", ","], ";"],
    ["Which format specifier is used for an integer?", ["%f", "%c", "%d", "%s"], "%d"],
    ["Which keyword declares an integer variable?", ["int", "float", "char", "double"], "int"],
    ["Which loop executes at least once?", ["for", "while", "do-while", "nested for"], "do-while"],
    ["Which operator is used to get the address of a variable?", ["*", "&", "%", "#"], "&"],
    ["Which index represents the first element of an array?", ["1", "-1", "0", "2"], "0"],
    ["Which header file is required for printf()?", ["stdlib.h", "string.h", "math.h", "stdio.h"], "stdio.h"],
    ["Which keyword is used to return a value from a function?", ["break", "return", "continue", "exit"], "return"]
  ],

  Java: [
    ["What is Java?", ["A database", "A programming language", "A browser", "An operating system"], "A programming language"],
    ["Which keyword is used to create a class?", ["class", "define", "struct", "object"], "class"],
    ["Which method is the entry point of a Java application?", ["start()", "run()", "main()", "execute()"], "main()"],
    ["Which keyword creates an object?", ["class", "new", "this", "static"], "new"],
    ["Which data type stores true or false?", ["int", "char", "boolean", "float"], "boolean"],
    ["Which keyword is used for inheritance?", ["implements", "extends", "inherits", "superclass"], "extends"],
    ["Which symbol is used to end a Java statement?", [":", ".", ";", ","], ";"],
    ["Which package contains the Scanner class?", ["java.io", "java.util", "java.net", "java.lang"], "java.util"],
    ["Which keyword prevents a variable from being reassigned?", ["static", "void", "final", "public"], "final"],
    ["Which feature allows the same method name with different parameters?", ["Inheritance", "Encapsulation", "Method overloading", "Abstraction"], "Method overloading"]
  ],

  Python: [
    ["Who developed Python?", ["James Gosling", "Guido van Rossum", "Dennis Ritchie", "Bjarne Stroustrup"], "Guido van Rossum"],
    ["Which function displays output in Python?", ["echo()", "display()", "print()", "write()"], "print()"],
    ["Which symbol is used for comments in Python?", ["//", "#", "/*", "--"], "#"],
    ["Which data type stores text?", ["int", "float", "str", "bool"], "str"],
    ["Which keyword defines a function?", ["function", "define", "fun", "def"], "def"],
    ["Which collection stores ordered and changeable items?", ["Tuple", "List", "Set", "Dictionary"], "List"],
    ["Which operator checks equality?", ["=", "==", "!=", ">"], "=="],
    ["Which loop iterates over a sequence?", ["if", "while only", "for", "switch"], "for"],
    ["Which keyword handles exceptions?", ["catch", "error", "except", "stop"], "except"],
    ["Which file extension is used for Python programs?", [".java", ".html", ".py", ".cpp"], ".py"]
  ],

  HTML: [
    ["What does HTML stand for?", ["High Text Machine Language", "HyperText Markup Language", "Hyper Transfer Main Language", "Home Tool Markup Language"], "HyperText Markup Language"],
    ["Which tag creates the largest heading?", ["<h6>", "<head>", "<h1>", "<title>"], "<h1>"],
    ["Which tag creates a paragraph?", ["<p>", "<para>", "<text>", "<br>"], "<p>"],
    ["Which tag creates a hyperlink?", ["<link>", "<a>", "<href>", "<url>"], "<a>"],
    ["Which attribute specifies an image location?", ["href", "alt", "src", "link"], "src"],
    ["Which tag creates an ordered list?", ["<ul>", "<ol>", "<li>", "<list>"], "<ol>"],
    ["Which tag creates a table row?", ["<td>", "<th>", "<tr>", "<table>"], "<tr>"],
    ["Which input type is used for an email address?", ["text", "password", "email", "number"], "email"],
    ["Which semantic tag represents the main content?", ["<footer>", "<main>", "<nav>", "<aside>"], "<main>"],
    ["Which tag is used to insert a line break?", ["<break>", "<lb>", "<br>", "<line>"], "<br>"]
  ],

  JavaScript: [
    ["What is JavaScript mainly used for?", ["Creating databases", "Making webpages interactive", "Managing hardware", "Creating operating systems"], "Making webpages interactive"],
    ["Which keyword declares a block-scoped variable?", ["print", "let", "echo", "display"], "let"],
    ["Which symbol is used for single-line comments?", ["#", "//", "<!--", "**"], "//"],
    ["Which function displays a message in the console?", ["print()", "echo()", "console.log()", "show()"], "console.log()"],
    ["Which operator checks strict equality?", ["=", "==", "===", "!="], "==="],
    ["Which keyword defines a function?", ["func", "function", "define", "method"], "function"],
    ["Which brackets are used to create an array?", ["{}", "()", "[]", "<>"], "[]"],
    ["Which method adds an item to the end of an array?", ["pop()", "push()", "shift()", "slice()"], "push()"],
    ["Which method selects an HTML element by its ID?", ["getElementById()", "getElement()", "queryClass()", "selectId()"], "getElementById()"],
    ["Which keyword declares a constant?", ["var", "let", "const", "static"], "const"]
  ]
};

function QuizProgress() {
  const languages = Object.keys(questionBank);

  const [selectedLanguage, setSelectedLanguage] = useState("C");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [completedLessons, setCompletedLessons] = useState(0);
  const [quizScores, setQuizScores] = useState(() => {
    return JSON.parse(localStorage.getItem("quizScores") || "{}");
  });

  const questions = questionBank[selectedLanguage];

  useEffect(() => {
    const savedLessons = localStorage.getItem("completedLessons");
    const lessons = savedLessons ? JSON.parse(savedLessons) : [];
    setCompletedLessons(lessons.length);
  }, []);

  const changeLanguage = (language) => {
    setSelectedLanguage(language);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer("");
    setShowFeedback(false);
    setQuizCompleted(false);
  };

  const handleNext = () => {
    if (!selectedAnswer) {
      alert("Please select an answer first.");
      return;
    }

    const isCorrect =
      selectedAnswer === questions[currentQuestion][2];

    const newScore = score + (isCorrect ? 1 : 0);

    setScore(newScore);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer("");
      setShowFeedback(false);
    } else {
      const updatedScores = {
        ...quizScores,
        [selectedLanguage]: newScore
      };

      setQuizScores(updatedScores);
      localStorage.setItem("quizScores", JSON.stringify(updatedScores));

      const averageScore = Math.round(
        Object.values(updatedScores).reduce((a, b) => a + b, 0) /
        Object.keys(updatedScores).length / 10 * 100
      );

      localStorage.setItem("quizScore", averageScore);
      setQuizCompleted(true);
    }
  };

  const retakeQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer("");
    setShowFeedback(false);
    setQuizCompleted(false);
  };

  const totalQuizScore = Object.values(quizScores).length
    ? Math.round(
        Object.values(quizScores).reduce((a, b) => a + b, 0) /
        Object.keys(quizScores).length / 10 * 100
      )
    : 0;

  const overallProgress = Math.round(
    ((completedLessons / 50) * 100 + totalQuizScore) / 2
  );

  return (
    <div className="quiz-page">

      <h1>Quiz & Progress 📊</h1>

      <div className="quiz-box">

        <h2>Choose Your Programming Language 💻</h2>

        <div className="course-buttons">
          {languages.map((language) => (
            <button
              key={language}
              onClick={() => changeLanguage(language)}
              className={
                selectedLanguage === language
                  ? "selected-answer"
                  : ""
              }
            >
              {language}
            </button>
          ))}
        </div>

        <h2>{selectedLanguage} Quiz 🧠</h2>

        {!quizCompleted ? (
          <>
            <p>
              Question {currentQuestion + 1} of {questions.length}
            </p>

            <p>{questions[currentQuestion][0]}</p>

            {questions[currentQuestion][1].map((option) => (
              <button
                key={option}
                onClick={() => {
                  setSelectedAnswer(option);
                  setShowFeedback(true);
                }}
                className={
                  selectedAnswer === option
                    ? "selected-answer"
                    : ""
                }
              >
                {option}
              </button>
            ))}

            {showFeedback && (
              <p className="answer-feedback">
                {selectedAnswer === questions[currentQuestion][2]
                  ? "✅ Correct answer!"
                  : "❌ Wrong answer. Remember this concept!"}
              </p>
            )}

            <button
              className="next-button"
              onClick={handleNext}
            >
              {currentQuestion === questions.length - 1
                ? "Finish Quiz"
                : "Next Question →"}
            </button>
          </>
        ) : (
          <div className="result-box">
            <h2>Quiz Completed 🎉</h2>

            <p>
              Your Score: <strong>{score}</strong> / 10
            </p>

            <p>
              Percentage: <strong>{score * 10}%</strong>
            </p>

            <button
              className="retake-button"
              onClick={retakeQuiz}
            >
              🔄 Retake Quiz
            </button>
          </div>
        )}

      </div>

      <div className="progress-box">

        <h2>Your Progress 📈</h2>

        <p>
          Lessons Completed: <strong>{completedLessons} / 50</strong>
        </p>

        <p>
          Quiz Languages Completed:{" "}
          <strong>{Object.keys(quizScores).length} / 5</strong>
        </p>

        <p>
          Overall Quiz Score: <strong>{totalQuizScore}%</strong>
        </p>

        <p>
          Overall Progress: <strong>{overallProgress}%</strong>
        </p>

        <h3>Language-wise Quiz Scores</h3>

        {languages.map((language) => (
          <p key={language}>
            {language}:{" "}
            <strong>
              {quizScores[language] !== undefined
                ? `${quizScores[language]}/10`
                : "Not attempted"}
            </strong>
          </p>
        ))}

      </div>

    </div>
  );
}

export default QuizProgress;

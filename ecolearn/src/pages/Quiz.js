import React, { useEffect, useState } from "react";

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [totalAwarded, setTotalAwarded] = useState(0);

  const quizzes = [
    {
      id: 1,
      title: "Renewable Energy Basics",
      difficulty: "Beginner",
      points: 100,
      questions: [
        {
          text: "Which of the following is a renewable energy source?",
          options: ["Coal", "Solar Energy", "Natural Gas", "Oil"],
          correct: 1,
          explanation: "Solar energy is a renewable resource from the sun that never depletes.",
          source: "www.solarenergyinternational.org"
        },
        {
          text: "What percentage of Earth's renewable energy comes from solar and wind combined?",
          options: ["5%", "15%", "25%", "40%"],
          correct: 2,
          explanation: "As of 2024, approximately 25% of global electricity generation comes from renewable sources.",
          source: "www.irena.org"
        }
      ]
    }
  ];

  useEffect(() => {
    console.log("Quiz component mounted");
  }, []);

  const handleAnswerClick = (index) => {
    setSelectedAnswer(index);
    setTimeout(() => {
      if (index === quizzes[0].questions[currentQuestion].correct) {
        setScore(score + 1);
        setTotalAwarded(totalAwarded + 10);
      }
      const nextQuestion = currentQuestion + 1;
      if (nextQuestion < quizzes[0].questions.length) {
        setCurrentQuestion(nextQuestion);
        setSelectedAnswer(null);
      } else {
        setShowScore(true);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer(null);
    setTotalAwarded(0);
  };

  return (
    <div className="container">
      <h1 className="fade-in">🎓 Knowledge Assessments</h1>
      <p style={{ textAlign: "center", color: "#666", marginBottom: "2rem" }}>
        Test your knowledge and earn points!
      </p>

      {!showScore ? (
        <div className="quiz-container fade-in-up">
          <div className="question-card">
            <div className="question-header">
              <span className="progress-step">
                Question {currentQuestion + 1}/{quizzes[0].questions.length}
              </span>
              <span style={{ fontSize: "1rem", fontWeight: "bold", color: "#2e7d32" }}>
                Score: {score}/{quizzes[0].questions.length}
              </span>
            </div>

            <h3 style={{ marginBottom: "2rem", fontSize: "1.3rem" }}>
              {quizzes[0].questions[currentQuestion].text}
            </h3>

            <div>
              {quizzes[0].questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  className={
                    selectedAnswer !== null
                      ? index === quizzes[0].questions[currentQuestion].correct
                        ? "option-button correct"
                        : index === selectedAnswer
                        ? "option-button incorrect"
                        : "option-button"
                      : "option-button"
                  }
                  onClick={() => handleAnswerClick(index)}
                  disabled={selectedAnswer !== null}
                >
                  {option}
                </button>
              ))}
            </div>

            {selectedAnswer !== null && (
              <div
                style={{
                  marginTop: "1.5rem",
                  padding: "1rem",
                  background:
                    selectedAnswer ===
                    quizzes[0].questions[currentQuestion].correct
                      ? "#e8f5e9"
                      : "#ffebee",
                  borderLeft: `4px solid ${
                    selectedAnswer ===
                    quizzes[0].questions[currentQuestion].correct
                      ? "#4caf50"
                      : "#f44336"
                  }`,
                  borderRadius: "6px",
                  animation: "fadeIn 0.5s ease"
                }}
              >
                <p style={{ margin: 0, fontWeight: "bold", marginBottom: "0.5rem" }}>
                  {selectedAnswer ===
                  quizzes[0].questions[currentQuestion].correct
                    ? "✓ Correct!"
                    : "✗ Incorrect"}
                </p>
                <p style={{ margin: 0, fontSize: "0.95rem" }}>
                  {quizzes[0].questions[currentQuestion].explanation}
                </p>
                <p style={{ margin: "0.5rem 0 0 0", fontSize: "0.85rem", opacity: 0.8 }}>
                  📚 Source: {quizzes[0].questions[currentQuestion].source}
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="quiz-container fade-in-up">
          <div
            className="card"
            style={{
              textAlign: "center",
              background: "linear-gradient(135deg, #4caf50 0%, #66bb6a 100%)",
              color: "white"
            }}
          >
            <h2 style={{ color: "white", marginTop: 0 }}>🎉 Quiz Completed!</h2>
            <div style={{ fontSize: "2.5rem", fontWeight: "bold", margin: "1rem 0" }}>
              {score}/{quizzes[0].questions.length}
            </div>
            <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
              You earned {totalAwarded} points! 🏆
            </p>
            <button className="btn-primary" onClick={resetQuiz}>
              Retake Quiz
            </button>
          </div>

          <div className="card" style={{ marginTop: "2rem" }}>
            <h3>📊 Quiz Summary</h3>
            <p>
              <strong>Difficulty:</strong> {quizzes[0].difficulty}
            </p>
            <p>
              <strong>Total Questions:</strong> {quizzes[0].questions.length}
            </p>
            <p>
              <strong>Correct Answers:</strong> {score}
            </p>
            <p>
              <strong>Success Rate:</strong>{" "}
              {Math.round((score / quizzes[0].questions.length) * 100)}%
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Quiz;

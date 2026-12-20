
import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import {
  Sparkles,
  ArrowLeft,
  Star,
  CheckCircle,
  XCircle,
  Trophy,
} from "lucide-react";

import { generateQuizQuestions } from "../services/quizServices";
import { saveQuizResult } from "../services/quizResultService";
import { awardQuizReward } from "../services/rewardService";

const confettiPieces = Array.from({ length: 35 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  delay: `${(index % 8) * 0.2}s`,
  duration: `${2.5 + (index % 5) * 0.4}s`,
  rotation: `${index * 47}deg`,
}));

function getAgeBasedDifficulty(age) {
  if (age >= 2 && age <= 4) return "Beginner";
  if (age >= 5 && age <= 7) return "Easy";
  if (age >= 8 && age <= 10) return "Medium";
  if (age >= 11 && age <= 12) return "Advanced";

  return "Easy";
}

function QuizPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedSubject = location.state?.topic || "Mathematics";

  const quizTopic =
    selectedSubject === "Mathematics"
      ? "Addition"
      : selectedSubject === "General Knowledge"
      ? "GK"
      : selectedSubject;

  const childAge = Number(localStorage.getItem("userAge"));

  // Apply age-based difficulty to ALL subjects.
  const hasRegisteredAge =
    Number.isInteger(childAge) && childAge >= 2 && childAge <= 12;

  const difficulty = getAgeBasedDifficulty(childAge);

  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [savingResult, setSavingResult] = useState(false);
  const [resultSaved, setResultSaved] = useState(false);
  const [saveError, setSaveError] = useState("");

  const [savingReward, setSavingReward] = useState(false);
  const [rewardAwarded, setRewardAwarded] = useState(false);
  const [rewardError, setRewardError] = useState("");

  const resultSaveStarted = useRef(false);

  // Generate a fresh AI quiz when the page opens.
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await generateQuizQuestions(
          quizTopic,
          difficulty,
          10
        );

        if (
          !response ||
          !Array.isArray(response.questions) ||
          response.questions.length === 0
        ) {
          throw new Error("AI did not return any quiz questions.");
        }

        // Keep options compatible with the existing quiz UI.
        const formattedQuestions = response.questions.map((question) => ({
          ...question,
          options: JSON.stringify(question.options),
        }));

        setQuestions(formattedQuestions);
      } catch (err) {
        console.error("AI quiz generation failed:", err);
        setError(err.message || "Unable to generate your quiz.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [quizTopic, difficulty]);

  // Save quiz result and award stars after completion.
  useEffect(() => {
    const saveResult = async () => {
      if (
        questions.length === 0 ||
        currentQuestion < questions.length ||
        resultSaveStarted.current
      ) {
        return;
      }

      resultSaveStarted.current = true;

      setSavingResult(true);
      setSaveError("");
      setRewardError("");

      try {
        const userId = localStorage.getItem("userId");

        if (!userId) {
          throw new Error("Student ID not found. Please login again.");
        }

        const resultData = {
          userId: Number(userId),
          topic: quizTopic,
          difficulty: difficulty,
          totalQuestions: questions.length,
          correctAnswers: score / 10,
          score: score,
        };

        // Save quiz result first.
        const savedResult = await saveQuizResult(resultData);

        setResultSaved(true);

        if (!savedResult || !savedResult.id) {
          throw new Error(
            "Quiz saved, but its result ID was not returned."
          );
        }

        // Award stars after successful result saving.
        setSavingReward(true);

        try {
          await awardQuizReward(userId, savedResult.id);
          setRewardAwarded(true);
        } catch (err) {
          console.error("Reward error:", err);

          setRewardError(
            "Quiz saved, but stars could not be awarded. Please try again later."
          );
        } finally {
          setSavingReward(false);
        }
      } catch (err) {
        setSaveError(err.message);
      } finally {
        setSavingResult(false);
      }
    };

    saveResult();
  }, [currentQuestion, questions, score, quizTopic, difficulty]);

  const question = questions[currentQuestion];

  const handleAnswer = (answer) => {
    if (!submitted) {
      setSelectedAnswer(answer);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswer && question) {
      if (selectedAnswer === question.correctAnswer) {
        setScore((previousScore) => previousScore + 10);
      }

      setSubmitted(true);
    }
  };

  const handleNext = () => {
    setCurrentQuestion((previousQuestion) => previousQuestion + 1);
    setSelectedAnswer(null);
    setSubmitted(false);
  };

  // Loading screen.
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-violet-100 via-sky-50 to-cyan-50">
        <div className="text-6xl animate-bounce">🤖</div>

        <h2 className="text-2xl font-bold text-violet-700">
          Creating your {selectedSubject} quiz...
        </h2>

        <p className="text-gray-500">
          Your AI teacher is preparing 10 questions! ✨
        </p>
      </div>
    );
  }

  // Error screen.
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-violet-50 p-6">
        <div className="text-6xl">😕</div>

        <h2 className="text-2xl font-bold text-red-500">
          Quiz generation failed
        </h2>

        <p className="text-gray-600 text-center">{error}</p>

        <button
          onClick={() => navigate("/dashboard")}
          className="bg-violet-600 text-white px-6 py-3 rounded-xl font-bold"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  // No questions.
  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-violet-50 p-6">
        <h2 className="text-2xl font-bold text-violet-700">
          No questions available!
        </h2>

        <button
          onClick={() => navigate("/dashboard")}
          className="bg-violet-600 text-white px-6 py-3 rounded-xl"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  // Quiz completed screen.
  if (currentQuestion >= questions.length) {
    return (
      <div className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center bg-gradient-to-br from-violet-100 via-sky-50 to-cyan-50 p-6">

        {rewardAwarded && (
          <>
            <style>{`
              @keyframes confettiFall {
                0% {
                  transform: translateY(-10vh) rotate(0deg);
                  opacity: 1;
                }
                100% {
                  transform: translateY(110vh) rotate(720deg);
                  opacity: 0;
                }
              }

              @keyframes starFloat {
                0%, 100% {
                  transform: translateY(0) scale(1);
                }
                50% {
                  transform: translateY(-18px) scale(1.15);
                }
              }

              @keyframes celebrationPop {
                0% {
                  transform: scale(0.5);
                  opacity: 0;
                }
                70% {
                  transform: scale(1.08);
                  opacity: 1;
                }
                100% {
                  transform: scale(1);
                  opacity: 1;
                }
              }
            `}</style>

            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {confettiPieces.map((piece) => (
                <div
                  key={piece.id}
                  className="absolute top-0 h-3 w-3 rounded-sm"
                  style={{
                    left: piece.left,
                    backgroundColor: [
                      "#FACC15",
                      "#A78BFA",
                      "#34D399",
                      "#60A5FA",
                      "#FB923C",
                      "#22D3EE",
                    ][piece.id % 6],
                    animation: `confettiFall ${piece.duration} ${piece.delay} linear infinite`,
                    transform: `rotate(${piece.rotation})`,
                  }}
                />
              ))}
            </div>
          </>
        )}

        <div className="relative z-10 bg-white p-10 rounded-3xl shadow-xl text-center max-w-md w-full">

          <Trophy size={65} className="text-yellow-400 mx-auto mb-4" />

          <h2 className="text-3xl font-extrabold text-violet-700">
            Quiz Completed!
          </h2>

          <p className="text-gray-500 mt-3">
            Great job! You completed all questions.
          </p>

          <div className="mt-6 bg-violet-50 p-6 rounded-2xl">
            <p className="text-gray-600 font-semibold">
              Your Final Score
            </p>

            <h3 className="text-4xl font-extrabold text-violet-700 mt-2">
              {score} / {questions.length * 10}
            </h3>

            <p className="text-green-600 font-bold mt-2">
              {Math.round((score / (questions.length * 10)) * 100)}%
              Accuracy
            </p>

            {savingResult && (
              <p className="text-violet-600 font-semibold mt-4">
                Saving your result... ⏳
              </p>
            )}

            {resultSaved && (
              <p className="text-green-600 font-bold mt-4">
                Quiz result saved successfully! ✅
              </p>
            )}

            {saveError && (
              <p className="text-red-500 font-semibold mt-4">
                {saveError}
              </p>
            )}

            {savingReward && (
              <p className="text-violet-600 font-semibold mt-4">
                Preparing your stars... ⭐
              </p>
            )}

            {rewardAwarded && (
              <div
                className="mt-5 bg-gradient-to-br from-yellow-100 via-amber-50 to-orange-100 border-2 border-yellow-300 rounded-2xl p-5 shadow-md"
                style={{ animation: "celebrationPop 0.7s ease-out" }}
              >
                <div
                  className="text-5xl mb-3"
                  style={{ animation: "starFloat 1.5s ease-in-out infinite" }}
                >
                  🌟
                </div>

                <p className="text-yellow-700 font-extrabold text-2xl">
                  Amazing!
                </p>

                <p className="text-orange-600 font-extrabold text-xl mt-2">
                  You earned 10 Stars!
                </p>

                <div className="flex justify-center gap-2 text-2xl mt-3">
                  ⭐ 🌟 ⭐
                </div>

                <p className="text-yellow-700 font-medium mt-3">
                  Keep learning and collecting stars!
                </p>
              </div>
            )}

            {rewardError && (
              <p className="text-red-500 font-semibold mt-4">
                {rewardError}
              </p>
            )}
          </div>

          <div className="text-5xl mt-6">
            {score === questions.length * 10
              ? "🌟"
              : score >= questions.length * 5
              ? "👏"
              : "💪"}
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            className="mt-6 bg-violet-600 hover:bg-violet-700 text-white px-8 py-3 rounded-xl font-bold transition shadow-md"
          >
            Back to Dashboard
          </button>

          {rewardAwarded && (
            <button
              onClick={() => navigate("/my-stars")}
              className="mt-3 w-full bg-yellow-400 hover:bg-yellow-500 text-yellow-950 px-8 py-3 rounded-xl font-bold transition shadow-md"
            >
              View My Stars ⭐
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-sky-50 to-cyan-50 p-6">

      <nav className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-md mb-8">
        <h1 className="text-2xl font-extrabold text-violet-700 flex items-center gap-2">
          <Sparkles className="text-yellow-400" />
          WonderLearn
        </h1>

        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-violet-600 font-semibold"
        >
          <ArrowLeft size={20} />
          Dashboard
        </button>
      </nav>

      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="text-6xl mb-3">
            {selectedSubject === "Science"
              ? "🔬"
              : selectedSubject === "English"
              ? "📚"
              : selectedSubject === "General Knowledge"
              ? "🌍"
              : "🧮"}
          </div>

          <h2 className="text-3xl font-extrabold text-violet-700">
            {selectedSubject} Quiz
          </h2>

          <p className="text-gray-500 mt-2">
            Think carefully and choose the correct answer!
          </p>

          <div className="inline-flex items-center gap-2 mt-4 bg-white px-5 py-2 rounded-full shadow-sm">
            <Sparkles size={18} className="text-violet-500" />

            <span className="font-semibold text-violet-700">
              {difficulty} Level
            </span>

            {hasRegisteredAge && (
              <span className="text-gray-500 text-sm">
                · Age {childAge}
              </span>
            )}
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">

          <div className="flex justify-between items-center mb-6">
            <span className="bg-violet-100 text-violet-700 px-4 py-2 rounded-full font-bold">
              Question {currentQuestion + 1} of {questions.length}
            </span>

            <span className="text-yellow-500 flex items-center gap-1 font-bold">
              <Star size={20} />
              Score: {score}
            </span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3 mb-8">
            <div
              className="bg-violet-600 h-3 rounded-full transition-all"
              style={{
                width: `${
                  ((currentQuestion + 1) / questions.length) * 100
                }%`,
              }}
            />
          </div>

          <h3 className="text-2xl font-bold text-gray-800 mb-8">
            {question.question}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {JSON.parse(question.options).map((option, index) => {
              const isCorrect = option === question.correctAnswer;
              const isSelected = option === selectedAnswer;

              let style =
                "border-2 border-violet-100 hover:border-violet-500";

              if (isSelected) {
                style = "border-2 border-violet-600 bg-violet-100";
              }

              if (submitted && isCorrect) {
                style = "border-2 border-green-500 bg-green-100";
              }

              if (submitted && isSelected && !isCorrect) {
                style = "border-2 border-red-500 bg-red-100";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  disabled={submitted}
                  className={`${style} p-5 rounded-2xl text-lg font-bold text-gray-700 transition`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {!submitted ? (
            <button
              onClick={handleSubmit}
              disabled={!selectedAnswer}
              className="w-full mt-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-500 text-white font-bold text-lg disabled:opacity-50"
            >
              Check Answer 🚀
            </button>
          ) : (
            <div className="mt-8 text-center">
              {selectedAnswer === question.correctAnswer ? (
                <div className="text-green-600 font-bold text-xl">
                  <CheckCircle className="inline mr-2" />
                  Excellent! Correct Answer! 🎉
                </div>
              ) : (
                <div className="text-red-500 font-bold text-xl">
                  <XCircle className="inline mr-2" />
                  Good try! The correct answer is{" "}
                  {question.correctAnswer}.
                </div>
              )}

              <button
                onClick={handleNext}
                className="mt-6 bg-violet-600 text-white px-8 py-3 rounded-xl font-bold"
              >
                {currentQuestion === questions.length - 1
                  ? "Finish Quiz 🏆"
                  : "Next Question →"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default QuizPage;


import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  RotateCcw,
  Puzzle,
} from "lucide-react";

import { getWordQuestions } from "../services/wordGameService";

function WordBuildingGame() {
  const navigate = useNavigate();

  const [difficulty, setDifficulty] = useState("");
  const [words, setWords] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedLetters, setSelectedLetters] = useState([]);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const currentWord = words[currentIndex];

  // Fetch questions from MySQL through Spring Boot
  const chooseDifficulty = async (level) => {
    setDifficulty(level);
    setLoading(true);
    setError("");
    setWords([]);
    setCurrentIndex(0);
    setSelectedLetters([]);
    setScore(0);
    setMessage("");

    try {
      const data = await getWordQuestions(level);

      setWords(data);

      if (data.length === 0) {
        setError("No questions found for this level.");
      }
    } catch (err) {
      setError("Unable to load questions. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLetterClick = (letter, index) => {
    if (message) return;

    setSelectedLetters((previous) => [
      ...previous,
      { letter, index },
    ]);
  };

  const removeLetter = (selectedIndex) => {
    if (message) return;

    setSelectedLetters((previous) =>
      previous.filter((_, index) => index !== selectedIndex)
    );
  };

  const checkAnswer = () => {
    const answer = selectedLetters
      .map((item) => item.letter)
      .join("");

    if (answer === currentWord.word) {
      setMessage("Amazing! Correct answer! 🎉");
      setScore((previousScore) => previousScore + 10);
    } else {
      setMessage("Not quite! Try again 😊");
    }
  };

  const nextWord = () => {
    if (currentIndex < words.length - 1) {
      setCurrentIndex((previous) => previous + 1);
      setSelectedLetters([]);
      setMessage("");
    } else {
      setMessage("Game completed! Great job! 🏆");
    }
  };

  const resetGame = () => {
    setCurrentIndex(0);
    setSelectedLetters([]);
    setScore(0);
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 p-6">
      <div className="max-w-3xl mx-auto">

        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-indigo-700 font-semibold mb-8"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        {!difficulty ? (
          <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
            <Puzzle size={55} className="mx-auto text-purple-600 mb-4" />

            <h1 className="text-3xl font-bold text-purple-700">
              Word Building Game
            </h1>

            <p className="text-gray-500 mt-3 mb-8">
              Choose your difficulty level to start playing!
            </p>

            <div className="grid gap-4">
              <button
                onClick={() => chooseDifficulty("Easy")}
                className="bg-green-100 hover:bg-green-200 text-green-800 p-5 rounded-2xl font-bold text-xl"
              >
                🟢 Easy
                <p className="text-sm font-normal mt-1">
                  Simple 3–4 letter words
                </p>
              </button>

              <button
                onClick={() => chooseDifficulty("Medium")}
                className="bg-yellow-100 hover:bg-yellow-200 text-yellow-800 p-5 rounded-2xl font-bold text-xl"
              >
                🟡 Medium
                <p className="text-sm font-normal mt-1">
                  5–6 letter words
                </p>
              </button>

              <button
                onClick={() => chooseDifficulty("Hard")}
                className="bg-red-100 hover:bg-red-200 text-red-800 p-5 rounded-2xl font-bold text-xl"
              >
                🔴 Hard
                <p className="text-sm font-normal mt-1">
                  7–9 letter words
                </p>
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl p-8 text-center">

            <h1 className="text-3xl font-bold text-purple-700">
              Word Building Game
            </h1>

            <p className="text-gray-500 mt-2">
              Difficulty: {difficulty}
            </p>

            <div className="flex justify-between items-center mt-8 mb-8">
              <div className="text-indigo-700 font-bold">
                Word: {currentIndex + 1}/{words.length}
              </div>

              <div className="flex items-center gap-2 text-yellow-500 font-bold">
                <Star fill="currentColor" />
                {score} Points
              </div>
            </div>

            {loading ? (
              <p className="text-lg text-purple-700 font-semibold py-10">
                Loading questions... ⏳
              </p>
            ) : error ? (
              <div className="py-10">
                <p className="text-red-600 font-semibold mb-5">
                  {error}
                </p>

                <button
                  onClick={() => chooseDifficulty(difficulty)}
                  className="bg-purple-600 text-white px-6 py-3 rounded-xl font-bold"
                >
                  Try Again
                </button>
              </div>
            ) : currentWord ? (
              <>
                <div className="text-8xl mb-4">
                  {currentWord.emoji}
                </div>

                <h2 className="text-xl font-semibold text-gray-700 mb-2">
                  What is this?
                </h2>

                <p className="text-gray-500 mb-6">
                  {currentWord.hint}
                </p>

                <div className="flex flex-wrap justify-center gap-2 mb-8 min-h-14">
                  {currentWord.word.split("").map((_, index) => (
                    <button
                      key={index}
                      onClick={() => removeLetter(index)}
                      className="w-12 h-12 border-2 border-indigo-300 rounded-xl text-xl font-bold text-indigo-700 bg-indigo-50"
                    >
                      {selectedLetters[index]?.letter || ""}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap justify-center gap-3 mb-8">
                  {currentWord.scrambledLetters.split(",").map((letter, index) => (
                    <button
                      key={index}
                      disabled={selectedLetters.some(
                        (item) => item.index === index
                      )}
                      onClick={() => handleLetterClick(letter, index)}
                      className="w-12 h-12 rounded-xl bg-purple-600 text-white text-xl font-bold shadow-md hover:bg-purple-700 disabled:opacity-30"
                    >
                      {letter}
                    </button>
                  ))}
                </div>

                {message && (
                  <p className="text-lg font-bold text-purple-700 mb-5">
                    {message}
                  </p>
                )}

                {!message.includes("completed") && (
                  <div className="flex justify-center gap-3 flex-wrap">
                    {message.includes("Correct") ? (
                      <button
                        onClick={nextWord}
                        className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold"
                      >
                        Next Word
                      </button>
                    ) : (
                      <button
                        onClick={checkAnswer}
                        disabled={selectedLetters.length !== currentWord.word.length}
                        className="bg-green-500 text-white px-8 py-3 rounded-xl font-bold disabled:opacity-40"
                      >
                        Check Answer
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setSelectedLetters([]);
                        setMessage("");
                      }}
                      className="bg-gray-200 text-gray-700 px-5 py-3 rounded-xl font-bold flex items-center gap-2"
                    >
                      <RotateCcw size={18} />
                      Try Again
                    </button>
                  </div>
                )}

                {message.includes("completed") && (
                  <div className="flex justify-center gap-3 flex-wrap">
                    <button
                      onClick={resetGame}
                      className="bg-purple-600 text-white px-6 py-3 rounded-xl font-bold"
                    >
                      Play Again
                    </button>

                    <button
                      onClick={() => {
                        setDifficulty("");
                        setWords([]);
                        setMessage("");
                        setError("");
                      }}
                      className="bg-indigo-100 text-indigo-700 px-6 py-3 rounded-xl font-bold"
                    >
                      Change Difficulty
                    </button>
                  </div>
                )}
              </>
            ) : null}

          </div>
        )}
      </div>
    </div>
  );
}

export default WordBuildingGame;

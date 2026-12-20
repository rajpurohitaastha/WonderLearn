
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Trophy, Star, BookOpen } from "lucide-react";
import { getQuizHistory } from "../services/quizResultService";

function QuizHistory() {
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const userId = localStorage.getItem("userId");

        if (!userId) {
          throw new Error("Please login again.");
        }

        const data = await getQuizHistory(userId);
        setHistory(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-sky-50 to-pink-100 p-6">

      <div className="max-w-5xl mx-auto">

        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-violet-700 font-semibold mb-6"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-3xl shadow-xl p-8">

          <div className="flex items-center gap-3 mb-8">
            <Trophy className="text-yellow-500" size={35} />

            <div>
              <h1 className="text-3xl font-bold text-violet-700">
                Quiz History
              </h1>
              <p className="text-gray-500">
                Check your previous quiz performances!
              </p>
            </div>
          </div>

          {loading && (
            <p className="text-center text-violet-600">
              Loading your quiz history...
            </p>
          )}

          {error && (
            <p className="text-center text-red-500">
              {error}
            </p>
          )}

          {!loading && !error && history.length === 0 && (
            <div className="text-center py-12">
              <BookOpen size={50} className="mx-auto text-violet-400 mb-4" />
              <h2 className="text-xl font-bold text-gray-700">
                No quiz attempts yet!
              </h2>
              <p className="text-gray-500 mt-2">
                Complete a quiz to see your history here.
              </p>
            </div>
          )}

          <div className="space-y-5">
            {history.map((item) => (
              <div
                key={item.id}
                className="border border-violet-100 rounded-2xl p-5 hover:shadow-md transition"
              >
                <div className="flex flex-wrap justify-between gap-4">

                  <div>
                    <h2 className="text-xl font-bold text-gray-800">
                      {item.topic}
                    </h2>

                    <p className="text-gray-500 mt-1">
                      Difficulty: {item.difficulty}
                    </p>

                    <p className="text-gray-500">
                      Date: {item.attemptedAt
                        ? new Date(item.attemptedAt).toLocaleString()
                        : "Not available"}
                    </p>
                  </div>

                  <div className="text-right">
                    <div className="flex items-center gap-2 text-yellow-500">
                      <Star size={22} />
                      <span className="text-2xl font-bold">
                        {item.score}
                      </span>
                    </div>

                    <p className="text-gray-600 mt-2">
                      {item.correctAnswers} / {item.totalQuestions} correct
                    </p>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

export default QuizHistory;

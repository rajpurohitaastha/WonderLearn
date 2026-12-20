
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Star, ArrowLeft, Sparkles } from "lucide-react";
import { getUserRewards } from "../services/rewardService";

function MyStars() {
  const navigate = useNavigate();

  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRewards = async () => {
      try {
        const userId = localStorage.getItem("userId");

        if (!userId) {
          setError("Please log in to see your stars.");
          return;
        }

        const data = await getUserRewards(userId);
        setRewards(data);
      } catch (err) {
        console.error("Error loading rewards:", err);
        setError("Unable to load your stars. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchRewards();
  }, []);

  const totalStars = rewards.reduce(
    (total, reward) => total + (Number(reward.stars) || 0),
    0
  );

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 p-6">
      <div className="mx-auto max-w-4xl">

        <button
          onClick={() => navigate("/dashboard")}
          className="mb-6 flex items-center gap-2 rounded-xl bg-white px-4 py-2 font-semibold text-gray-700 shadow hover:bg-yellow-100"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div className="mb-8 text-center">
          <div className="mb-3 flex justify-center">
            <div className="rounded-full bg-yellow-200 p-5">
              <Star size={48} className="fill-yellow-500 text-yellow-600" />
            </div>
          </div>

          <h1 className="text-4xl font-extrabold text-orange-600">
            My Stars
          </h1>

          <p className="mt-2 text-gray-600">
            Every star shows how much you have learned!
          </p>
        </div>

        <div className="mb-8 rounded-3xl bg-gradient-to-r from-yellow-300 to-orange-300 p-8 text-center shadow-lg">
          <Sparkles className="mx-auto mb-2 text-orange-700" size={32} />

          <p className="font-bold text-orange-900">
            Your Total Stars
          </p>

          <div className="my-2 flex items-center justify-center gap-3">
            <Star size={42} className="fill-yellow-600 text-yellow-700" />
            <span className="text-6xl font-extrabold text-orange-900">
              {loading ? "..." : totalStars}
            </span>
          </div>

          <p className="font-semibold text-orange-900">
            Keep learning and collecting stars!
          </p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-lg">
          <h2 className="mb-5 text-2xl font-bold text-gray-800">
            ⭐ Stars History
          </h2>

          {loading && (
            <p className="py-6 text-center text-gray-500">
              Loading your stars...
            </p>
          )}

          {!loading && error && (
            <p className="py-6 text-center text-red-500">
              {error}
            </p>
          )}

          {!loading && !error && rewards.length === 0 && (
            <div className="py-10 text-center">
              <Star
                size={48}
                className="mx-auto mb-3 text-yellow-400"
              />
              <p className="font-semibold text-gray-700">
                No stars earned yet!
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Complete a quiz to earn your first 10 stars.
              </p>
            </div>
          )}

          {!loading && !error && rewards.length > 0 && (
            <div className="space-y-4">
              {rewards.map((reward) => (
                <div
                  key={reward.id}
                  className="flex items-center justify-between rounded-2xl border border-yellow-100 bg-yellow-50 p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-yellow-200 p-3">
                      <Star
                        size={24}
                        className="fill-yellow-500 text-yellow-600"
                      />
                    </div>

                    <div>
                      <p className="font-bold text-gray-800">
                        {reward.reason || "Quiz completed"}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatDate(reward.earnedAt)}
                      </p>
                    </div>
                  </div>

                  <p className="text-lg font-extrabold text-orange-600">
                    +{reward.stars} ⭐
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default MyStars;

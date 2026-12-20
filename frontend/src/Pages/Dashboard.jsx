
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import {
  Sparkles,
  BookOpen,
  Calculator,
  FlaskConical,
  Languages,
  Trophy,
  Star,
  User,
  LogOut,
  Gamepad2,
  Puzzle,
  Bot,
  Brain,
  Rocket,
  ArrowRight,
  Heart,
  PartyPopper,
} from "lucide-react";

import { getUserRewards } from "../services/rewardService";

const subjects = [
  {
    title: "Mathematics",
    description: "Numbers, puzzles and fun calculations",
    icon: Calculator,
    color: "bg-violet-100 text-violet-600",
    button: "bg-violet-500 hover:bg-violet-600",
    path: "/quiz",
  },
  {
    title: "Science",
    description: "Explore the amazing world around you",
    icon: FlaskConical,
    color: "bg-emerald-100 text-emerald-600",
    button: "bg-emerald-500 hover:bg-emerald-600",
    path: "/quiz",
  },
  {
    title: "History",
    description: "Explore the past and discover great civilizations",
    icon: BookOpen,
    color: "bg-amber-100 text-amber-600",
    button: "bg-amber-500 hover:bg-amber-600",
    path: "/quiz",
  },
  {
    title: "English",
    description: "Learn words and improve your language",
    icon: Languages,
    color: "bg-pink-100 text-pink-600",
    button: "bg-pink-500 hover:bg-pink-600",
    path: "/quiz",
  },
  {
    title: "General Knowledge",
    description: "Discover something new every day",
    icon: BookOpen,
    color: "bg-sky-100 text-sky-600",
    button: "bg-sky-500 hover:bg-sky-600",
    path: "/quiz",
  },
];

function Dashboard() {
  const navigate = useNavigate();

  const [totalStars, setTotalStars] = useState(0);
  const [loadingRewards, setLoadingRewards] = useState(true);
  const [rewardError, setRewardError] = useState("");

  const userName = localStorage.getItem("userName") || "Student";

  useEffect(() => {
    const fetchRewards = async () => {
      try {
        const userId = localStorage.getItem("userId");

        if (!userId) {
          setRewardError("Please login again to view your stars.");
          return;
        }

        const rewards = await getUserRewards(userId);

        const stars = rewards.reduce(
          (total, reward) => total + Number(reward.stars || 0),
          0
        );

        setTotalStars(stars);
      } catch (error) {
        console.error("Failed to fetch rewards:", error);
        setRewardError("Unable to load your stars.");
      } finally {
        setLoadingRewards(false);
      }
    };

    fetchRewards();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  const handleSubjectClick = (subject) => {
    navigate(subject.path, {
      state: { topic: subject.title },
    });
  };

  const cardStyle =
    "bg-white rounded-[28px] p-6 shadow-lg shadow-slate-200/60 border border-white hover:shadow-xl hover:-translate-y-2 transition-all duration-300";

  return (
    <div className="min-h-screen overflow-hidden bg-gradient-to-br from-sky-100 via-purple-50 to-pink-100">

      {/* Decorative background */}
      <div className="fixed top-20 left-0 text-6xl opacity-20 pointer-events-none">
        ☁️
      </div>
      <div className="fixed top-96 right-0 text-6xl opacity-20 pointer-events-none">
        🌈
      </div>

      {/* Navbar */}
      <nav className="relative z-10 bg-white/90 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-pink-400 to-purple-500 p-3 rounded-2xl text-white shadow-md">
              <Sparkles size={26} />
            </div>

            <div>
              <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                WonderLearn
              </h1>
              <p className="text-xs font-semibold text-gray-400">
                LEARN • PLAY • GROW
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-5">
            <div className="hidden sm:flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-full">
              <div className="bg-purple-200 p-2 rounded-full">
                <User size={17} className="text-purple-700" />
              </div>
              <span className="font-bold text-purple-700">
                {userName}
              </span>
            </div>

            <button
              onClick={handleLogout}
              title="Logout"
              className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-500 px-4 py-3 rounded-xl font-bold transition"
            >
              <LogOut size={19} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>

        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 py-8 md:py-10">

        {/* Welcome Banner */}
        <section className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-violet-600 via-purple-500 to-pink-500 p-7 md:p-12 text-white shadow-xl shadow-purple-200 mb-9">

          <div className="absolute -right-12 -top-16 w-64 h-64 rounded-full bg-white/10" />
          <div className="absolute right-40 -bottom-24 w-60 h-60 rounded-full bg-white/10" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">

            <div className="max-w-2xl text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm font-bold mb-5">
                <PartyPopper size={17} />
                YOUR LEARNING ADVENTURE STARTS HERE!
              </div>

              <h2 className="text-3xl md:text-5xl font-black leading-tight mb-4">
                Hey, {userName}! 👋
                <br />
                Ready to Explore?
              </h2>

              <p className="text-purple-100 text-base md:text-lg font-medium leading-relaxed">
                Welcome to WonderLearn! Discover amazing things,
                play exciting games and collect stars while learning.
              </p>

              <button
                onClick={() =>
                  document.getElementById("subjects")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className="mt-7 inline-flex items-center gap-2 bg-yellow-300 hover:bg-yellow-200 text-purple-900 px-7 py-3.5 rounded-2xl font-extrabold shadow-lg transition hover:scale-105"
              >
                Start Exploring
                <ArrowRight size={20} />
              </button>
            </div>

            <div className="relative flex-shrink-0 text-center">
              <div className="text-8xl md:text-9xl drop-shadow-lg animate-bounce">
                🧑‍🚀
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-5 py-2 mt-3 font-bold">
                Let's Learn Together! 🚀
              </div>
              <span className="absolute -top-5 -right-3 text-4xl animate-pulse">
                ⭐
              </span>
              <span className="absolute bottom-12 -left-8 text-3xl">
                ✨
              </span>
            </div>

          </div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">

          <div className="relative overflow-hidden bg-gradient-to-br from-yellow-300 to-orange-300 rounded-[28px] p-6 shadow-lg shadow-yellow-100">
            <div className="absolute -right-5 -top-8 text-8xl opacity-20">
              ⭐
            </div>

            <div className="relative flex items-center gap-5">
              <div className="bg-white/70 p-4 rounded-2xl shadow-sm">
                <Star size={36} className="fill-yellow-400 text-orange-500" />
              </div>

              <div>
                <p className="font-bold text-orange-900/70">
                  Your Star Collection
                </p>

                <h3 className="text-3xl font-black text-orange-950">
                  {loadingRewards ? "Loading..." : `${totalStars} Stars`}
                </h3>

                {rewardError && (
                  <p className="text-red-700 text-xs mt-1">
                    {rewardError}
                  </p>
                )}

                {!loadingRewards && !rewardError && (
                  <button
                    onClick={() => navigate("/my-stars")}
                    className="mt-2 text-sm font-extrabold text-orange-950 underline underline-offset-4"
                  >
                    View My Stars →
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden bg-gradient-to-br from-rose-300 to-pink-400 rounded-[28px] p-6 shadow-lg shadow-pink-100">
            <div className="absolute -right-5 -top-8 text-8xl opacity-20">
              🏆
            </div>

            <div className="relative flex items-center gap-5">
              <div className="bg-white/70 p-4 rounded-2xl shadow-sm">
                <Trophy size={36} className="text-pink-600" />
              </div>

              <div>
                <p className="font-bold text-pink-950/70">
                  Your Achievements
                </p>
                <h3 className="text-3xl font-black text-pink-950">
                  0 Lessons
                </h3>
                <p className="text-sm font-semibold text-pink-950/70 mt-2">
                  Every little step counts! 🌟
                </p>
              </div>
            </div>
          </div>

        </section>

        {/* AI Learning Zone */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-indigo-100 p-3 rounded-2xl">
              <Bot className="text-indigo-600" size={27} />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-gray-800">
                AI Learning Zone
              </h2>
              <p className="text-sm text-gray-500 font-medium">
                Your smart learning buddy is waiting!
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 rounded-[30px] p-7 md:p-9 text-white shadow-xl shadow-blue-100">

            <div className="absolute -right-10 -bottom-24 w-64 h-64 rounded-full bg-white/10" />

            <div className="relative flex flex-col md:flex-row items-center justify-between gap-7">

              <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-5">
                <div className="bg-white/20 backdrop-blur-sm p-6 rounded-3xl">
                  <Bot size={58} />
                </div>

                <div>
                  <span className="text-xs font-extrabold tracking-widest text-cyan-100">
                    MEET YOUR FRIENDLY AI
                  </span>

                  <h3 className="text-2xl md:text-3xl font-black mt-1 mb-2">
                    AI Personal Teacher 🤖
                  </h3>

                  <p className="text-blue-50 max-w-xl leading-relaxed">
                    Ask any question and learn with your friendly AI teacher.
                    Get simple explanations in English, Hindi and Marathi.
                    You can also speak your questions!
                  </p>
                </div>
              </div>

              <button
                onClick={() => navigate("/ai-teacher")}
                className="relative flex-shrink-0 bg-white text-indigo-700 font-extrabold px-7 py-4 rounded-2xl hover:bg-yellow-200 hover:text-indigo-900 transition shadow-lg hover:scale-105"
              >
                Talk to Teacher →
              </button>

            </div>
          </div>
        </section>

        {/* Subjects */}
        <section id="subjects" className="mb-12 scroll-mt-6">

          <div className="mb-7">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-100 p-3 rounded-2xl">
                <BookOpen className="text-yellow-600" size={27} />
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-black text-gray-800">
                  Choose Your Adventure 📚
                </h2>
                <p className="text-sm text-gray-500 font-medium">
                  Pick a subject and discover something wonderful!
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {subjects.map((subject) => {
              const Icon = subject.icon;

              return (
                <div
                  key={subject.title}
                  className={`${cardStyle} group`}
                >
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center ${subject.color} group-hover:rotate-6 group-hover:scale-110 transition duration-300`}
                  >
                    <Icon size={34} />
                  </div>

                  <h3 className="text-xl font-extrabold text-gray-800 mt-5">
                    {subject.title}
                  </h3>

                  <p className="text-gray-500 mt-2 text-sm leading-relaxed min-h-[48px]">
                    {subject.description}
                  </p>

                  <button
                    onClick={() => handleSubjectClick(subject)}
                    className={`mt-5 w-full text-white px-4 py-3 rounded-xl font-bold transition shadow-sm hover:shadow-md ${subject.button}`}
                  >
                    Explore Now →
                  </button>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => navigate("/quiz-history")}
            className="mt-6 inline-flex items-center gap-2 bg-white hover:bg-purple-50 text-purple-700 border-2 border-purple-200 px-6 py-3 rounded-2xl font-extrabold shadow-sm transition"
          >
            <Trophy size={19} />
            View Quiz History
            <ArrowRight size={18} />
          </button>

        </section>

        {/* Panda Story World */}
        <section className="mb-12">

          <div className="flex items-center gap-3 mb-6">
            <div className="bg-pink-100 p-3 rounded-2xl">
              <Heart className="text-pink-500" size={27} />
            </div>

            <div>
              <h2 className="text-2xl md:text-3xl font-black text-gray-800">
                Magical Story Time 🐼
              </h2>
              <p className="text-sm text-gray-500 font-medium">
                Cute stories and magical adventures await!
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden bg-gradient-to-r from-pink-400 via-fuchsia-500 to-purple-500 rounded-[30px] p-7 md:p-9 text-white shadow-xl shadow-pink-100">

            <div className="absolute -right-12 -top-20 text-[220px] opacity-10">
              📖
            </div>

            <div className="relative flex flex-col md:flex-row items-center justify-between gap-7">

              <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-5">
                <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-5 text-7xl shadow-inner">
                  🐼
                </div>

                <div>
                  <span className="text-xs font-extrabold tracking-widest text-pink-100">
                    YOUR STORY FRIEND
                  </span>

                  <h3 className="text-2xl md:text-3xl font-black mt-1 mb-2">
                    Panda's Story World 📖
                  </h3>

                  <p className="text-pink-50 max-w-xl leading-relaxed">
                    Meet Panda, your cute storytelling friend!
                    Enjoy magical adventures, bedtime stories and
                    exciting tales with Panda.
                  </p>
                </div>
              </div>

              <button
                onClick={() => navigate("/story-world")}
                className="flex-shrink-0 bg-white text-pink-600 font-extrabold px-7 py-4 rounded-2xl hover:bg-yellow-200 hover:text-pink-800 transition shadow-lg hover:scale-105"
              >
                Explore Stories →
              </button>

            </div>
          </div>
        </section>

        {/* Learning Games */}
        <section className="mb-10">

          <div className="flex items-center gap-3 mb-7">
            <div className="bg-purple-100 p-3 rounded-2xl">
              <Gamepad2 className="text-purple-600" size={29} />
            </div>

            <div>
              <h2 className="text-2xl md:text-3xl font-black text-gray-800">
                Fun Learning Games 🎮
              </h2>
              <p className="text-sm text-gray-500 font-medium">
                Play games, sharpen your mind and earn stars!
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* Word Building */}
            <div className={`${cardStyle} group border-b-4 border-pink-400`}>
              <div className="flex justify-between items-start">
                <div className="w-16 h-16 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center group-hover:rotate-6 group-hover:scale-110 transition">
                  <Puzzle size={35} />
                </div>
                <span className="bg-pink-100 text-pink-600 text-xs font-extrabold px-3 py-2 rounded-full">
                  WORD FUN
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-gray-800 mt-5">
                Word Building
              </h3>

              <p className="text-gray-500 mt-2 leading-relaxed">
                Learn new words by arranging scrambled letters
                and solving fun puzzles.
              </p>

              <button
                onClick={() => navigate("/word-building")}
                className="mt-6 w-full bg-pink-500 hover:bg-pink-600 text-white px-5 py-3 rounded-xl font-extrabold transition shadow-sm"
              >
                Play Now →
              </button>
            </div>

            {/* Memory Game */}
            <div className={`${cardStyle} group border-b-4 border-purple-400`}>
              <div className="flex justify-between items-start">
                <div className="w-16 h-16 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center group-hover:rotate-6 group-hover:scale-110 transition">
                  <Brain size={35} />
                </div>
                <span className="bg-purple-100 text-purple-600 text-xs font-extrabold px-3 py-2 rounded-full">
                  BRAIN FUN
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-gray-800 mt-5">
                Memory Matching
              </h3>

              <p className="text-gray-500 mt-2 leading-relaxed">
                Flip colourful cards, remember the pictures
                and find all matching pairs!
              </p>

              <button
                onClick={() => navigate("/memory-game")}
                className="mt-6 w-full bg-purple-500 hover:bg-purple-600 text-white px-5 py-3 rounded-xl font-extrabold transition shadow-sm"
              >
                Play Now →
              </button>
            </div>

            {/* More adventures */}
            <div className={`${cardStyle} group border-b-4 border-sky-400 bg-gradient-to-br from-white to-sky-50`}>
              <div className="flex justify-between items-start">
                <div className="w-16 h-16 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center group-hover:rotate-6 group-hover:scale-110 transition">
                  <Rocket size={35} />
                </div>
                <span className="bg-sky-100 text-sky-600 text-xs font-extrabold px-3 py-2 rounded-full">
                  MORE FUN
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-gray-800 mt-5">
                More Adventures!
              </h3>

              <p className="text-gray-500 mt-2 leading-relaxed">
                Keep exploring WonderLearn. More exciting
                learning games are on their way!
              </p>

              <div className="mt-6 flex items-center gap-2 text-sky-600 font-extrabold">
                <Sparkles size={19} />
                Stay Curious!
              </div>
            </div>

          </div>
        </section>

        {/* Bottom encouragement */}
        <section className="text-center bg-white/80 backdrop-blur-sm rounded-[28px] p-7 border border-white shadow-sm">
          <div className="text-4xl mb-3">🌈 ⭐ 🦋</div>
          <h3 className="text-xl md:text-2xl font-black text-purple-700">
            You are a WonderLearner!
          </h3>
          <p className="text-gray-500 mt-2 font-medium">
            Keep exploring, keep smiling and never stop learning! 💖
          </p>
        </section>

      </main>

      <footer className="text-center py-6 text-sm font-semibold text-purple-500">
        Made with 💖 for little learners | WonderLearn
      </footer>

    </div>
  );
}

export default Dashboard;

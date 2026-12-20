
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

import {
  Sparkles,
  BookOpen,
  Rocket,
  Puzzle,
  Palette,
  Star,
  LockKeyhole,
  Mail,
  ArrowRight,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const result = await loginUser(formData);

      if (result.message === "Login successful!") {
        localStorage.setItem("userId", result.id);
        localStorage.setItem("userName", result.fullName);
        localStorage.setItem("userEmail", result.email);
        localStorage.setItem("userAge", result.age);

        navigate("/dashboard");
      } else {
        setMessage(result.message);
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-100 via-purple-100 to-cyan-100 flex items-center justify-center p-4 sm:p-6">

      {/* Background Decorations */}
      <div className="absolute -top-24 -left-20 w-80 h-80 bg-yellow-300/40 rounded-full blur-3xl" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-cyan-300/40 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 left-1/4 w-96 h-96 bg-blue-300/40 rounded-full blur-3xl" />

      <Star className="absolute top-12 left-12 text-yellow-400 w-8 h-8 animate-pulse" />
      <Sparkles className="absolute top-24 right-16 text-purple-400 w-9 h-9 animate-pulse" />
      <Star className="absolute bottom-16 left-16 text-sky-400 w-8 h-8 animate-pulse" />

      {/* Main Login Card */}
      <div className="relative z-10 w-full max-w-6xl bg-white/90 backdrop-blur-xl rounded-[2.5rem] shadow-2xl overflow-hidden border border-white grid md:grid-cols-2">

        {/* Left Welcome Section */}
        <div className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 text-white p-8 sm:p-12 flex flex-col items-center justify-center text-center min-h-[480px]">

          <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-400/20 rounded-full" />
          <div className="absolute -bottom-24 -right-16 w-80 h-80 bg-sky-300/20 rounded-full" />
          <div className="absolute top-20 right-12 w-12 h-12 border-4 border-white/20 rounded-xl rotate-12" />
          <div className="absolute bottom-32 left-12 w-8 h-8 bg-yellow-300/30 rounded-full" />

          <div className="relative z-10 max-w-md">

            {/* Logo */}
            <div className="flex items-center justify-center gap-3 mb-12">
              <div className="bg-white/20 p-3 rounded-2xl shadow-lg">
                <Sparkles className="w-9 h-9 text-yellow-300" />
              </div>

              <span className="text-3xl sm:text-4xl font-black tracking-tight">
                WonderLearn
              </span>
            </div>

            <div className="inline-flex items-center gap-2 bg-white/15 px-5 py-2 rounded-full text-sm font-semibold mb-6 border border-white/20">
              <Star size={16} className="text-yellow-300" />
              Your magical learning world
            </div>

            <h1 className="text-4xl sm:text-5xl font-black leading-tight mb-5">
              Hey, Little
              <span className="block text-yellow-300">
                Explorer! 🚀
              </span>
            </h1>

            <p className="text-purple-100 text-lg leading-relaxed mb-9">
              Every day is a new adventure!
              Come learn, play, explore and discover
              something wonderful.
            </p>

            {/* Feature Icons */}
            <div className="flex justify-center gap-3 sm:gap-5 mb-9">
              <div className="bg-white/20 p-4 rounded-2xl border border-white/20 hover:scale-110 transition">
                <BookOpen size={28} />
              </div>

              <div className="bg-white/20 p-4 rounded-2xl border border-white/20 hover:scale-110 transition">
                <Rocket size={28} />
              </div>

              <div className="bg-white/20 p-4 rounded-2xl border border-white/20 hover:scale-110 transition">
                <Puzzle size={28} />
              </div>

              <div className="bg-white/20 p-4 rounded-2xl border border-white/20 hover:scale-110 transition">
                <Palette size={28} />
              </div>
            </div>

            <div className="text-8xl mb-4 animate-bounce">
              🧑‍🚀
            </div>

            <h3 className="text-2xl font-extrabold">
              Learn • Play • Grow!
            </h3>

            <p className="text-purple-200 text-sm mt-3">
              A little learning makes a big difference.
            </p>
          </div>
        </div>

        {/* Right Login Section */}
        <div className="p-7 sm:p-12 lg:p-16 flex flex-col justify-center">

          <div className="text-center mb-9">

            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-3xl text-5xl shadow-lg mb-5">
              👋
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-violet-800">
              Welcome Back!
            </h2>

            <p className="text-gray-500 mt-3 text-base">
              Your next adventure is waiting for you.
            </p>

            <div className="flex justify-center gap-1 mt-4">
              {[1, 2, 3, 4, 5].map((item) => (
                <Star
                  key={item}
                  size={17}
                  className="fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Email */}
            <div>
              <label className="block text-sm font-bold text-violet-800 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400 w-5 h-5" />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-5 py-4 rounded-2xl bg-purple-50 border-2 border-purple-100 text-gray-700 placeholder-gray-400 outline-none focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100 transition duration-300"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-bold text-violet-800 mb-2">
                Password
              </label>

              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400 w-5 h-5" />

                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-5 py-4 rounded-2xl bg-purple-50 border-2 border-purple-100 text-gray-700 placeholder-gray-400 outline-none focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100 transition duration-300"
                />
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="group w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white font-extrabold text-lg shadow-lg shadow-purple-200 hover:shadow-xl hover:shadow-purple-300 hover:-translate-y-1 active:scale-[0.98] transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center gap-3"
            >
              {loading ? (
                "Please wait..."
              ) : (
                <>
                  Let's Explore
                  <Rocket size={21} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition" />
                </>
              )}
            </button>

          </form>

          {/* Error Message */}
          {message && (
            <div className="text-center mt-5 px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-red-600 font-semibold text-sm">
              {message}
            </div>
          )}

          {/* Register Link */}
          <div className="text-center mt-8">
            <p className="text-gray-500">
              New to WonderLearn?
            </p>

            <Link
              to="/register"
              className="inline-flex items-center gap-2 mt-2 text-violet-700 font-extrabold hover:text-sky-600 transition"
            >
              Create Your Account
              <ArrowRight size={17} />
            </Link>
          </div>

          {/* Footer */}
          <div className="mt-10 pt-6 border-t border-purple-100 text-center">
            <p className="text-gray-400 text-sm">
              Made with 💜 for curious little minds
            </p>

            <p className="text-xs text-gray-300 mt-2">
              ✨ Dream Big. Learn More. Shine Bright. ✨
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;

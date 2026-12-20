
import { useState } from "react";
import { registerUser } from "../services/authService";
import { Link } from "react-router-dom";

import {
  Sparkles,
  BookOpen,
  Rocket,
  Puzzle,
  Palette,
  User,
  Mail,
  Lock,
  Calendar,
  Star,
} from "lucide-react";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    age: "",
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
      const registrationData = {
        ...formData,
        age: Number(formData.age),
      };

      const result = await registerUser(registrationData);
      setMessage(result);

      setFormData({
        fullName: "",
        email: "",
        password: "",
        age: "",
      });
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center bg-gradient-to-br from-sky-100 via-purple-100 to-cyan-100 p-4 sm:p-6">

      {/* Background Decorations */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-yellow-300/40 rounded-full blur-3xl" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-cyan-300/40 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 left-1/4 w-80 h-80 bg-blue-300/40 rounded-full blur-3xl" />

      <Star className="absolute top-12 left-12 text-yellow-400 w-8 h-8 animate-pulse" />
      <Sparkles className="absolute top-20 right-16 text-purple-400 w-9 h-9 animate-pulse" />

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-6xl grid md:grid-cols-2 bg-white/95 backdrop-blur-xl rounded-[2.5rem] shadow-2xl overflow-hidden border border-white">

        {/* Left Section */}
        <div className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 text-white p-8 sm:p-12 flex flex-col items-center justify-center text-center min-h-[500px]">

          <div className="absolute -top-16 -left-16 w-56 h-56 bg-white/10 rounded-full" />
          <div className="absolute -bottom-20 -right-16 w-72 h-72 bg-sky-300/20 rounded-full" />

          <div className="absolute top-20 right-12 w-12 h-12 border-4 border-white/20 rounded-xl rotate-12" />
          <div className="absolute bottom-32 left-12 w-8 h-8 bg-yellow-300/30 rounded-full" />

          <div className="relative z-10 max-w-md">

            {/* Logo */}
            <div className="flex items-center justify-center gap-3 text-3xl sm:text-4xl font-black mb-10">
              <div className="bg-white/20 p-3 rounded-2xl">
                <Sparkles className="text-yellow-300 w-9 h-9" />
              </div>
              WonderLearn
            </div>

            <div className="inline-flex items-center gap-2 bg-white/15 px-5 py-2 rounded-full text-sm font-semibold mb-6 border border-white/20">
              <Star size={16} className="text-yellow-300" />
              Your magical learning world
            </div>

            <h1 className="text-4xl sm:text-5xl font-black mb-5 leading-tight">
              Start Your
              <span className="block text-yellow-300">
                Adventure! 🚀
              </span>
            </h1>

            <p className="text-purple-100 text-lg leading-relaxed mb-10">
              Create your account and explore a world
              full of knowledge, fun and creativity.
            </p>

            {/* Feature Icons */}
            <div className="flex justify-center gap-4 sm:gap-5 mb-8">
              <div className="bg-white/20 p-4 rounded-2xl border border-white/20">
                <BookOpen size={28} />
              </div>

              <div className="bg-white/20 p-4 rounded-2xl border border-white/20">
                <Rocket size={28} />
              </div>

              <div className="bg-white/20 p-4 rounded-2xl border border-white/20">
                <Puzzle size={28} />
              </div>

              <div className="bg-white/20 p-4 rounded-2xl border border-white/20">
                <Palette size={28} />
              </div>
            </div>

            <div className="text-8xl mb-4 animate-bounce">
              🧑‍🚀
            </div>

            <h3 className="text-2xl font-extrabold">
              Every Day is a New Discovery!
            </h3>

            <p className="text-purple-200 text-sm mt-3">
              Learn something new. Shine every day!
            </p>

          </div>
        </div>

        {/* Right Registration Section */}
        <div className="p-7 sm:p-10 lg:p-12 flex flex-col justify-center">

          <div className="text-center mb-7">

            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-3xl text-5xl shadow-lg mb-4">
              🌟
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-violet-800">
              Create Account
            </h2>

            <p className="text-gray-500 mt-2">
              Join WonderLearn and start exploring!
            </p>

          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-bold text-violet-800 mb-2">
                Full Name
              </label>

              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" size={20} />

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-5 py-3.5 rounded-2xl bg-purple-50 border-2 border-purple-100 outline-none focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100 transition"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-bold text-violet-800 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" size={20} />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-5 py-3.5 rounded-2xl bg-purple-50 border-2 border-purple-100 outline-none focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100 transition"
                />
              </div>
            </div>

            {/* Age */}
            <div>
              <label className="block text-sm font-bold text-violet-800 mb-2">
                Child's Age
              </label>

              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" size={20} />

                <select
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-5 py-3.5 rounded-2xl bg-purple-50 border-2 border-purple-100 text-gray-700 outline-none focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100 transition appearance-none cursor-pointer"
                >
                  <option value="">Select child's age</option>

                  {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((age) => (
                    <option key={age} value={age}>
                      {age} Years Old
                    </option>
                  ))}
                </select>
              </div>

              <p className="text-xs text-gray-400 mt-2">
                We'll use this to choose suitable learning questions.
              </p>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-bold text-violet-800 mb-2">
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" size={20} />

                <input
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                  className="w-full pl-12 pr-5 py-3.5 rounded-2xl bg-purple-50 border-2 border-purple-100 outline-none focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100 transition"
                />
              </div>

              <p className="text-xs text-gray-400 mt-2">
                Password must contain at least 8 characters.
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="group w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white font-extrabold text-lg shadow-lg shadow-purple-200 hover:shadow-xl hover:-translate-y-1 active:scale-[0.98] transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {loading ? "Creating Account..." : "Join the Adventure 🚀"}
            </button>

          </form>

          {/* Message */}
          {message && (
            <div className="text-center mt-5 px-4 py-3 rounded-xl bg-violet-50 border border-violet-100 text-violet-700 font-semibold text-sm">
              {message}
            </div>
          )}

          {/* Login Link */}
          <p className="text-center text-gray-500 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-violet-700 font-extrabold hover:text-sky-600 transition"
            >
              Login
            </Link>
          </p>

          {/* Footer */}
          <div className="mt-7 pt-5 border-t border-purple-100 text-center">
            <p className="text-gray-400 text-sm">
              Made with 💜 for curious minds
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

export default Register;


import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import QuizHistory from "./Pages/QuizHistory";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";
import QuizPage from "./Pages/QuizPage";
import WordBuildingGame from "./Pages/WordBuildingGame";
import AITeacher from "./Pages/AITeacher";
import StoryWorld from "./Pages/StoryWorld";
import MyStars from "./Pages/MyStars";
import MemoryGame from "./Pages/MemoryGame";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/quiz-history" element={<QuizHistory />} />
        <Route path="/word-building" element={<WordBuildingGame />} />
        <Route path="/ai-teacher" element={<AITeacher />} />
        <Route path="/story-world" element={<StoryWorld />} />
        <Route path="/my-stars" element={<MyStars />} />
        <Route path="/memory-game" element={<MemoryGame />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  Bot,
  Send,
  Sparkles,
  Lightbulb,
  Volume2,
  Loader2,
  Mic,
  MicOff,
  User,
  RotateCcw,
  MessageSquare,
  Plus,
  History,
  X,
} from "lucide-react";

import {
  askAITeacher,
  saveChatMessage,
  getChatHistory,
  getAllConversations,
} from "../services/aiTeacherService";

function AITeacher() {
  const navigate = useNavigate();

  const [userId] = useState(() => localStorage.getItem("userId"));

  const [conversationId, setConversationId] = useState(
    () => Date.now().toString()
  );

  const [conversations, setConversations] = useState([]);
  const [conversationHistory, setConversationHistory] = useState([]);

  const [ageGroup, setAgeGroup] = useState("6-8");
  const [language, setLanguage] = useState("English");
  const [question, setQuestion] = useState("");

  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);

  // Load all previous conversations
  const loadConversations = async () => {
    if (!userId) return;

    try {
      const data = await getAllConversations(userId);
      setConversations(data);
    } catch (err) {
      console.error("Error loading conversations:", err);
    }
  };

  useEffect(() => {
    loadConversations();
  }, [userId]);

  // Load selected conversation
  const openConversation = async (selectedId) => {
    if (!userId || !selectedId) return;

    stopSpeaking();
    setHistoryLoading(true);
    setError("");
    setQuestion("");

    try {
      const data = await getChatHistory(userId, selectedId);

      setConversationId(selectedId);

      setConversationHistory(
        data.map((message) => ({
          role: message.role,
          content: message.content,
        }))
      );

      if (data.length > 0) {
        setAgeGroup(data[0].ageGroup || "6-8");
        setLanguage(data[0].language || "English");
      }

      setShowSidebar(false);
    } catch (err) {
      setError("Could not load this conversation.");
      console.error(err);
    } finally {
      setHistoryLoading(false);
    }
  };

  // Speak AI answer
  const speakAnswer = (text) => {
    if (!("speechSynthesis" in window)) {
      setError("Speech is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang =
      language === "Hindi"
        ? "hi-IN"
        : language === "Marathi"
        ? "mr-IN"
        : "en-US";

    speech.rate = 0.85;

    speech.onstart = () => setIsSpeaking(true);
    speech.onend = () => setIsSpeaking(false);
    speech.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(speech);
  };

  // Stop speaking
  const stopSpeaking = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    setIsSpeaking(false);
  };

  // Voice input
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Voice input is not supported. Please use Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang =
      language === "Hindi"
        ? "hi-IN"
        : language === "Marathi"
        ? "mr-IN"
        : "en-US";

    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      setError("");
    };

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;

      setQuestion((previous) =>
        previous ? `${previous} ${spokenText}` : spokenText
      );
    };

    recognition.onerror = (event) => {
      setIsListening(false);

      if (event.error === "not-allowed") {
        setError("Please allow microphone permission in Chrome.");
      } else {
        setError("Could not recognize your voice. Please try again.");
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    try {
      recognition.start();
    } catch (err) {
      setIsListening(false);
      setError("Microphone could not start. Please try again.");
    }
  };

  // Ask AI Teacher
  const handleAskQuestion = async () => {
    const currentQuestion = question.trim();

    if (!currentQuestion || loading) return;

    if (!userId) {
      setError("Please login again. User ID was not found.");
      return;
    }

    stopSpeaking();
    setLoading(true);
    setError("");

    try {
      const data = await askAITeacher({
        question: currentQuestion,
        ageGroup,
        language,
        conversationHistory,
      });

      if (!data.answer) {
        throw new Error("AI Teacher returned an empty answer.");
      }

      const updatedHistory = [
        ...conversationHistory,
        {
          role: "user",
          content: currentQuestion,
        },
        {
          role: "assistant",
          content: data.answer,
        },
      ];

      setConversationHistory(updatedHistory);
      setQuestion("");

      try {
        await saveChatMessage({
          userId,
          conversationId,
          role: "user",
          content: currentQuestion,
          ageGroup,
          language,
        });

        await saveChatMessage({
          userId,
          conversationId,
          role: "assistant",
          content: data.answer,
          ageGroup,
          language,
        });

        await loadConversations();
      } catch (saveError) {
        console.error("Chat saving error:", saveError);
        setError("AI answer received, but saving to MySQL failed.");
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Start new conversation
  const startNewConversation = () => {
    stopSpeaking();

    setConversationId(Date.now().toString());
    setConversationHistory([]);
    setQuestion("");
    setError("");
    setShowSidebar(false);
  };

  const suggestions = [
    "Why is the sky blue? 🌈",
    "How do plants grow? 🌱",
    "What is gravity? 🌍",
    "How does the human heart work? ❤️",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 p-3 md:p-6">

      <div className="max-w-6xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-indigo-700 font-semibold mb-5"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-5 md:p-6 text-white">

            <div className="flex items-center justify-between gap-3">

              <div className="flex items-center gap-3">

                <div className="bg-white p-3 rounded-2xl">
                  <Bot size={35} className="text-purple-600" />
                </div>

                <div>
                  <h1 className="text-xl md:text-3xl font-bold">
                    AI Personal Teacher
                  </h1>

                  <p className="text-indigo-100 mt-1 text-sm">
                    Your friendly learning companion! ✨
                  </p>
                </div>

              </div>

              <button
                onClick={() => setShowSidebar(true)}
                className="bg-white/20 hover:bg-white/30 p-3 rounded-xl"
                title="Previous conversations"
              >
                <History size={23} />
              </button>

            </div>
          </div>

          <div className="flex min-h-[650px] relative">

            {/* Conversation Sidebar */}
            <aside className={`${
              showSidebar ? "translate-x-0" : "-translate-x-full"
            } fixed md:static top-0 left-0 z-30 h-full md:h-auto w-72 bg-gray-50 border-r border-gray-200 p-4 transition-transform duration-300 md:translate-x-0 ${
              showSidebar ? "md:block" : "md:block"
            }`}>

              <div className="flex items-center justify-between mb-5">

                <h2 className="font-bold text-gray-800 flex items-center gap-2">
                  <History size={19} />
                  Chat History
                </h2>

                <button
                  onClick={() => setShowSidebar(false)}
                  className="md:hidden p-2 text-gray-500"
                >
                  <X size={20} />
                </button>

              </div>

              <button
                onClick={startNewConversation}
                className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-xl font-semibold mb-5"
              >
                <Plus size={19} />
                New Conversation
              </button>

              <div className="space-y-2 max-h-[500px] overflow-y-auto">

                {conversations.length === 0 && (
                  <p className="text-sm text-gray-500 text-center py-5">
                    No previous conversations yet.
                  </p>
                )}

                {conversations.map((chat) => (
                  <button
                    key={chat.conversationId}
                    onClick={() => openConversation(chat.conversationId)}
                    className={`w-full text-left p-3 rounded-xl transition ${
                      conversationId === chat.conversationId
                        ? "bg-purple-100 border border-purple-300"
                        : "bg-white hover:bg-purple-50 border border-gray-100"
                    }`}
                  >
                    <div className="flex items-center gap-2 text-gray-700">
                      <MessageSquare
                        size={17}
                        className="shrink-0 text-purple-600"
                      />

                      <span className="text-sm font-medium truncate">
                        {chat.title || "New Conversation"}
                      </span>
                    </div>

                    <p className="text-xs text-gray-400 mt-2 ml-6">
                      {chat.createdAt
                        ? new Date(chat.createdAt).toLocaleDateString()
                        : ""}
                    </p>
                  </button>
                ))}

              </div>
            </aside>

            {/* Mobile Sidebar Overlay */}
            {showSidebar && (
              <div
                onClick={() => setShowSidebar(false)}
                className="fixed inset-0 bg-black/30 z-20 md:hidden"
              />
            )}

            {/* Main Chat */}
            <main className="flex-1 min-w-0 p-4 md:p-8">

              {/* New Conversation Button */}
              <div className="flex justify-end mb-5">

                <button
                  onClick={startNewConversation}
                  className="flex items-center gap-2 bg-purple-50 hover:bg-purple-100 text-purple-700 px-4 py-2 rounded-xl font-semibold text-sm"
                >
                  <RotateCcw size={17} />
                  New Chat
                </button>

              </div>

              {/* Age and Language */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">

                <div>
                  <label className="block font-semibold text-gray-700 mb-2">
                    Choose Age Group
                  </label>

                  <select
                    value={ageGroup}
                    onChange={(e) => setAgeGroup(e.target.value)}
                    className="w-full border border-indigo-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-400"
                  >
                    <option value="2-5">2–5 years</option>
                    <option value="6-8">6–8 years</option>
                    <option value="9-12">9–12 years</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-2">
                    Choose Language
                  </label>

                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full border border-indigo-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-400"
                  >
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Marathi">Marathi</option>
                  </select>
                </div>

              </div>

              {/* Loading Previous Chat */}
              {historyLoading && (
                <div className="flex items-center gap-3 text-purple-700 mb-5">
                  <Loader2 className="animate-spin" size={22} />
                  Loading conversation...
                </div>
              )}

              {/* Welcome Message */}
              {conversationHistory.length === 0 && !historyLoading && (
                <>
                  <div className="bg-purple-50 border border-purple-100 rounded-2xl p-5 mb-6">

                    <div className="flex items-center gap-2 text-purple-700 font-bold mb-3">
                      <Sparkles size={20} />
                      Hello, Little Explorer!
                    </div>

                    <p className="text-gray-700 leading-relaxed">
                      I am your AI teacher. You can ask me anything about
                      science, mathematics, animals, nature and many more
                      topics. Let's learn something new today!
                    </p>

                  </div>

                  <div className="mb-8">

                    <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                      <Lightbulb className="text-yellow-500" />
                      Try asking me something
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                      {suggestions.map((item, index) => (
                        <button
                          key={index}
                          onClick={() =>
                            setQuestion(item.replace(/ [🌈🌱🌍❤️]$/, ""))
                          }
                          className="text-left bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 rounded-xl p-4 text-indigo-800 font-medium transition"
                        >
                          {item}
                        </button>
                      ))}

                    </div>
                  </div>
                </>
              )}

              {/* Conversation Messages */}
              {conversationHistory.length > 0 && (
                <div className="mb-6 space-y-5">

                  <h2 className="font-bold text-gray-800 text-lg">
                    Our Conversation 💬
                  </h2>

                  {conversationHistory.map((message, index) => (
                    <div
                      key={index}
                      className={`flex gap-3 ${
                        message.role === "user"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >

                      {message.role === "assistant" && (
                        <div className="bg-purple-100 text-purple-700 rounded-full p-3 h-fit shrink-0">
                          <Bot size={22} />
                        </div>
                      )}

                      <div
                        className={`max-w-[85%] rounded-2xl p-4 ${
                          message.role === "user"
                            ? "bg-indigo-600 text-white"
                            : "bg-green-50 border border-green-200 text-gray-700"
                        }`}
                      >

                        <div className="flex items-center justify-between gap-4 mb-2">

                          <span
                            className={`font-bold text-sm ${
                              message.role === "user"
                                ? "text-indigo-100"
                                : "text-green-800"
                            }`}
                          >
                            {message.role === "user" ? "You" : "AI Teacher"}
                          </span>

                          {message.role === "assistant" && (
                            <button
                              onClick={() => speakAnswer(message.content)}
                              className="text-green-700 hover:text-green-900"
                              title="Speak answer"
                            >
                              <Volume2 size={20} />
                            </button>
                          )}

                        </div>

                        <p className="leading-relaxed whitespace-pre-line">
                          {message.content}
                        </p>

                      </div>

                      {message.role === "user" && (
                        <div className="bg-indigo-100 text-indigo-700 rounded-full p-3 h-fit shrink-0">
                          <User size={22} />
                        </div>
                      )}

                    </div>
                  ))}

                </div>
              )}

              {/* AI Thinking */}
              {loading && (
                <div className="bg-indigo-50 rounded-2xl p-5 mb-6 flex items-center gap-3 text-indigo-700">
                  <Loader2 className="animate-spin" size={24} />
                  <p className="font-semibold">
                    Your AI teacher is thinking...
                  </p>
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 text-red-700">
                  {error}
                </div>
              )}

              {/* Question Input */}
              <div>

                <label className="block font-semibold text-gray-700 mb-2">
                  Ask Your Question
                </label>

                <div className="flex gap-2">

                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleAskQuestion();
                      }
                    }}
                    placeholder="Type or speak your question..."
                    className="flex-1 min-w-0 border border-indigo-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400"
                  />

                  <button
                    onClick={startListening}
                    disabled={isListening || loading}
                    className={`px-4 rounded-xl text-white transition ${
                      isListening
                        ? "bg-red-500 animate-pulse"
                        : "bg-indigo-600 hover:bg-indigo-700"
                    } disabled:opacity-60`}
                    title="Speak your question"
                  >
                    {isListening ? (
                      <MicOff size={20} />
                    ) : (
                      <Mic size={20} />
                    )}
                  </button>

                  <button
                    disabled={!question.trim() || loading}
                    onClick={handleAskQuestion}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-5 rounded-xl disabled:opacity-40"
                  >
                    {loading ? (
                      <Loader2 className="animate-spin" size={20} />
                    ) : (
                      <Send size={20} />
                    )}
                  </button>

                </div>

                {isListening && (
                  <p className="text-sm text-red-600 mt-2 animate-pulse">
                    🎤 Listening... Speak your question now.
                  </p>
                )}

                <p className="text-xs text-gray-400 mt-3">
                  Ask questions by typing or speaking. Your AI teacher can
                  remember your conversation!
                </p>

              </div>

            </main>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AITeacher;

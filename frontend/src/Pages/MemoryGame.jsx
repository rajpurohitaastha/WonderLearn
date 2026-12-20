
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, RotateCcw, Star, Clock, Brain } from "lucide-react";
import { awardMemoryGameReward } from "../services/rewardService";

const cardItems = [
  { id: 1, emoji: "🐼", name: "Panda" },
  { id: 2, emoji: "🦁", name: "Lion" },
  { id: 3, emoji: "🐸", name: "Frog" },
  { id: 4, emoji: "🐵", name: "Monkey" },
  { id: 5, emoji: "🐰", name: "Rabbit" },
  { id: 6, emoji: "🦋", name: "Butterfly" },
];

function createCards() {
  return [...cardItems, ...cardItems]
    .map((item, index) => ({
      ...item,
      cardId: index,
    }))
    .sort(() => Math.random() - 0.5);
}

function createGameSessionId() {
  return crypto.randomUUID();
}

function MemoryGame() {
  const navigate = useNavigate();

  const [cards, setCards] = useState(createCards);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [locked, setLocked] = useState(false);

  const [gameSessionId, setGameSessionId] = useState(createGameSessionId);
  const [rewardStatus, setRewardStatus] = useState("waiting");
  const [rewardRetryCount, setRewardRetryCount] = useState(0);

  const rewardRequestStarted = useRef(false);

  const gameCompleted = matchedCards.length === cardItems.length * 2;

  // Game timer
  useEffect(() => {
    if (gameCompleted) return;

    const timer = setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [gameCompleted]);

  // Check selected cards
  useEffect(() => {
    if (flippedCards.length !== 2) return;

    setLocked(true);
    setMoves((previous) => previous + 1);

    const firstCard = cards.find(
      (card) => card.cardId === flippedCards[0]
    );

    const secondCard = cards.find(
      (card) => card.cardId === flippedCards[1]
    );

    const timeout = setTimeout(() => {
      if (firstCard.id === secondCard.id) {
        setMatchedCards((previous) => [
          ...previous,
          firstCard.cardId,
          secondCard.cardId,
        ]);
      }

      setFlippedCards([]);
      setLocked(false);
    }, 800);

    return () => clearTimeout(timeout);
  }, [flippedCards, cards]);

  // Award 10 stars when the game is completed
  useEffect(() => {
    if (!gameCompleted || rewardRequestStarted.current) return;

    const userId = localStorage.getItem("userId");

    if (!userId) {
      setRewardStatus("missing-user");
      return;
    }

    rewardRequestStarted.current = true;
    setRewardStatus("loading");

    awardMemoryGameReward(userId, gameSessionId)
      .then(() => {
        setRewardStatus("success");
      })
      .catch((error) => {
        console.error("Memory Game reward error:", error);
        rewardRequestStarted.current = false;
        setRewardStatus("error");
      });
  }, [gameCompleted, gameSessionId, rewardRetryCount]);

  const handleFlip = (card) => {
    if (
      locked ||
      flippedCards.includes(card.cardId) ||
      matchedCards.includes(card.cardId) ||
      gameCompleted
    ) {
      return;
    }

    setFlippedCards((previous) => [...previous, card.cardId]);
  };

  const restartGame = () => {
    setCards(createCards());
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setSeconds(0);
    setLocked(false);

    setGameSessionId(createGameSessionId());
    setRewardStatus("waiting");
    setRewardRetryCount(0);
    rewardRequestStarted.current = false;
  };

  const formatTime = () => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-sky-100 p-5">
      <nav className="max-w-4xl mx-auto flex items-center justify-between bg-white rounded-2xl shadow-md p-4 mb-8">
        <h1 className="text-xl md:text-2xl font-extrabold text-purple-700 flex items-center gap-2">
          <Brain className="text-pink-500" />
          Memory Match
        </h1>

        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-purple-700 font-semibold"
        >
          <ArrowLeft size={20} />
          Dashboard
        </button>
      </nav>

      <main className="max-w-3xl mx-auto">
        <div className="text-center mb-7">
          <div className="text-6xl mb-3">🧠</div>

          <h2 className="text-3xl md:text-4xl font-extrabold text-purple-700">
            Find the Matching Pairs!
          </h2>

          <p className="text-gray-600 mt-2">
            Flip two cards and find their matching pictures.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-2xl p-4 text-center shadow">
            <p className="text-sm text-gray-500">Moves</p>
            <p className="text-2xl font-extrabold text-purple-700">{moves}</p>
          </div>

          <div className="bg-white rounded-2xl p-4 text-center shadow">
            <p className="text-sm text-gray-500">Matched</p>
            <p className="text-2xl font-extrabold text-green-600">
              {matchedCards.length / 2}/{cardItems.length}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-4 text-center shadow">
            <p className="text-sm text-gray-500 flex justify-center gap-1">
              <Clock size={16} /> Time
            </p>
            <p className="text-2xl font-extrabold text-orange-600">
              {formatTime()}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 md:gap-5">
          {cards.map((card) => {
            const isFlipped =
              flippedCards.includes(card.cardId) ||
              matchedCards.includes(card.cardId);

            const isMatched = matchedCards.includes(card.cardId);

            return (
              <button
                key={card.cardId}
                onClick={() => handleFlip(card)}
                disabled={isMatched || locked}
                aria-label={isFlipped ? card.name : "Hidden memory card"}
                className={`aspect-square rounded-2xl md:rounded-3xl flex flex-col items-center justify-center shadow-md transition-all duration-300 transform hover:scale-105 ${
                  isMatched
                    ? "bg-green-100 border-4 border-green-400"
                    : isFlipped
                    ? "bg-white border-4 border-purple-400"
                    : "bg-gradient-to-br from-purple-500 to-pink-500 text-white"
                }`}
              >
                {isFlipped ? (
                  <>
                    <span className="text-4xl md:text-5xl">
                      {card.emoji}
                    </span>
                    <span className="text-xs font-bold text-gray-600 mt-2">
                      {card.name}
                    </span>
                  </>
                ) : (
                  <span className="text-4xl md:text-5xl">❓</span>
                )}
              </button>
            );
          })}
        </div>

        {gameCompleted && (
          <div className="mt-8 bg-white rounded-3xl p-7 text-center shadow-xl border-2 border-yellow-300">
            <div className="text-6xl mb-3">🏆</div>

            <h3 className="text-3xl font-extrabold text-purple-700">
              Amazing! You Won!
            </h3>

            <p className="text-gray-600 mt-3">
              You matched all the animals!
            </p>

            <div className="my-5 bg-yellow-100 rounded-2xl p-5">
              <Star
                size={40}
                className="fill-yellow-400 text-yellow-500 mx-auto"
              />

              <p className="text-xl font-extrabold text-yellow-700 mt-2">
                Great Memory Skills! ⭐
              </p>

              <p className="text-gray-600 mt-2">
                Moves: {moves} | Time: {formatTime()}
              </p>

              {rewardStatus === "loading" && (
                <p className="mt-3 text-purple-700 font-semibold">
                  Saving your 10 stars...
                </p>
              )}

              {rewardStatus === "success" && (
                <p className="mt-3 text-green-700 font-bold">
                  🎉 Congratulations! You earned 10 Stars!
                </p>
              )}

              {rewardStatus === "error" && (
                <div className="mt-3">
                  <p className="text-red-600 font-semibold">
                    Could not save your stars. Please try again.
                  </p>

                  <button
                    onClick={() => setRewardRetryCount((previous) => previous + 1)}
                    className="mt-2 text-purple-700 underline font-bold"
                  >
                    Retry
                  </button>
                </div>
              )}

              {rewardStatus === "missing-user" && (
                <p className="mt-3 text-red-600 font-semibold">
                  Please log in again to save your stars.
                </p>
              )}
            </div>

            <button
              onClick={restartGame}
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-7 py-3 rounded-xl"
            >
              Play Again
            </button>

            <button
              onClick={() => navigate("/my-stars")}
              className="block mx-auto mt-4 text-purple-700 font-bold underline"
            >
              View My Stars
            </button>
          </div>
        )}

        {!gameCompleted && (
          <div className="text-center mt-7">
            <button
              onClick={restartGame}
              className="flex items-center gap-2 mx-auto bg-white hover:bg-purple-50 text-purple-700 font-bold px-6 py-3 rounded-xl shadow"
            >
              <RotateCcw size={18} />
              Restart Game
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default MemoryGame;
